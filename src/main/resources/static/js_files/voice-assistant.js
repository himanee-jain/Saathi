
document.addEventListener("DOMContentLoaded", () => {

    const micButton = document.getElementById("micButton");
    const endCallButton = document.getElementById("endCallButton");
    const voiceSelect = document.getElementById("voiceSelect");
    const canvas = document.getElementById("frequencyCanvas");

    const ctx = canvas.getContext("2d");

    const interactionLabel =
        document.querySelector(".interaction-label");

    const interactionSubtitle =
        document.querySelector(".interaction-subtitle");

    const API_URL =
        "http://localhost:8080/api/assistant/voice";

    let microphoneStream = null;
    let mediaRecorder = null;
    let audioContext = null;
    let analyser = null;
    let animationFrame = null;

    let audioChunks = [];

    let isRecording = false;
    let isProcessing = false;
    let isSpeaking = false;
    let discardRecording = false;

    // --------------------------------
    // VOICE PREFERENCES
    // --------------------------------

    const defaultVoice = "en-IN-female";

    const savedVoice =
        localStorage.getItem("saathiVoicePreference");

    const voiceOptions = voiceSelect
        ? [...voiceSelect.options].map(option => option.value)
        : [];

    if (
        voiceSelect &&
        voiceOptions.includes(savedVoice)
    ) {
        voiceSelect.value = savedVoice;
    } else if (voiceSelect) {
        voiceSelect.value = defaultVoice;
    }

    function getVoicePreference() {
        return voiceSelect
            ? voiceSelect.value
            : defaultVoice;
    }

    function getReplyLanguage() {
        return getVoicePreference().startsWith("hi-IN")
            ? "Hindi"
            : "English";
    }

    function getVoiceLocale() {
        return getVoicePreference().startsWith("hi-IN")
            ? "hi-IN"
            : "en-IN";
    }

    voiceSelect?.addEventListener("change", () => {
        localStorage.setItem(
            "saathiVoicePreference",
            voiceSelect.value
        );
    });

    // --------------------------------
    // STATUS DISPLAY
    // --------------------------------

    function setStatus(label, subtitle) {

        if (interactionLabel) {
            interactionLabel.textContent = label;
        }

        if (interactionSubtitle) {
            interactionSubtitle.textContent = subtitle;
        }
    }

    // --------------------------------
    // FREQUENCY CANVAS
    // --------------------------------

    function resizeCanvas() {

        const rect = canvas.getBoundingClientRect();
        const ratio = window.devicePixelRatio || 1;

        canvas.width = rect.width * ratio;
        canvas.height = rect.height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        drawIdleFrequency();
    }

    function drawIdleFrequency() {

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        ctx.clearRect(0, 0, width, height);

        const count = 45;
        const gap = 5;

        const barWidth = Math.max(
            2,
            (width - gap * (count - 1)) / count
        );

        for (let i = 0; i < count; i++) {

            const distance =
                Math.abs(i - count / 2) / (count / 2);

            const barHeight = 3 + (1 - distance) * 5;

            ctx.fillStyle = "rgba(182,154,219,0.35)";

            ctx.beginPath();

            ctx.roundRect(
                i * (barWidth + gap),
                (height - barHeight) / 2,
                barWidth,
                barHeight,
                5
            );

            ctx.fill();
        }
    }

    async function startVisualizer(stream) {

        try {

            audioContext = new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

            await audioContext.resume();

            if (!isRecording) return;

            analyser = audioContext.createAnalyser();

            analyser.fftSize = 256;
            analyser.smoothingTimeConstant = 0.85;

            const source =
                audioContext.createMediaStreamSource(stream);

            source.connect(analyser);

            drawFrequency();

        } catch (error) {

            console.warn(
                "Frequency visualization unavailable:",
                error
            );
        }
    }

    function drawFrequency() {

        if (!isRecording || !analyser) {
            drawIdleFrequency();
            return;
        }

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        const frequencies =
            new Uint8Array(analyser.frequencyBinCount);

        const timeData =
            new Uint8Array(analyser.fftSize);

        analyser.getByteFrequencyData(frequencies);
        analyser.getByteTimeDomainData(timeData);

        let sum = 0;

        for (let i = 0; i < timeData.length; i++) {

            const sample = (timeData[i] - 128) / 128;

            sum += sample * sample;
        }

        const volume =
            Math.sqrt(sum / timeData.length);

        const soundDetected = volume > 0.025;

        ctx.clearRect(0, 0, width, height);

        const count = 45;
        const gap = 5;

        const barWidth = Math.max(
            2,
            (width - gap * (count - 1)) / count
        );

        for (let i = 0; i < count; i++) {

            const index = Math.floor(
                i * frequencies.length / count
            );

            const value = soundDetected
                ? frequencies[index] / 255
                : 0;

            const distance =
                Math.abs(i - count / 2) / (count / 2);

            const barHeight = soundDetected
                ? Math.max(
                    3,
                    value * height * 1.2 *
                    (1 - distance * 0.35)
                )
                : 3;

            const x = i * (barWidth + gap);
            const y = (height - barHeight) / 2;

            const gradient = ctx.createLinearGradient(
                0, y, 0, y + barHeight
            );

            gradient.addColorStop(0, "#B69ADB");
            gradient.addColorStop(0.5, "#8763B5");
            gradient.addColorStop(1, "#91AD91");

            ctx.fillStyle = soundDetected
                ? gradient
                : "rgba(182,154,219,0.35)";

            ctx.beginPath();

            ctx.roundRect(
                x, y, barWidth, barHeight, 5
            );

            ctx.fill();
        }

        animationFrame =
            requestAnimationFrame(drawFrequency);
    }

    // --------------------------------
    // AUDIO RESOURCE CLEANUP
    // --------------------------------

    function releaseMicrophone() {

        if (microphoneStream) {

            microphoneStream.getTracks().forEach(track => {
                track.stop();
            });

            microphoneStream = null;
        }

        if (animationFrame) {

            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        if (audioContext) {

            audioContext.close().catch(console.warn);
            audioContext = null;
        }

        analyser = null;

        micButton.classList.remove("active");

        drawIdleFrequency();
    }

    // --------------------------------
    // START RECORDING
    // --------------------------------

    async function startRecording() {

        if (
            isRecording ||
            isProcessing ||
            isSpeaking
        ) {
            return;
        }

        if (
            !navigator.mediaDevices ||
            !navigator.mediaDevices.getUserMedia ||
            !window.MediaRecorder
        ) {

            alert(
                "Audio recording is not supported. Please use updated Google Chrome and open Saathi using localhost or HTTPS."
            );

            return;
        }

        try {

            setStatus(
                "CONNECTING",
                "Please allow microphone access."
            );

            microphoneStream =
                await navigator.mediaDevices.getUserMedia({
                    audio: {
                        echoCancellation: true,
                        noiseSuppression: true,
                        autoGainControl: true
                    }
                });

            const formats = [
                "audio/webm;codecs=opus",
                "audio/webm",
                "audio/ogg;codecs=opus",
                "audio/mp4"
            ];

            const selectedFormat = formats.find(format =>
                MediaRecorder.isTypeSupported(format)
            );

            mediaRecorder = selectedFormat
                ? new MediaRecorder(
                    microphoneStream,
                    { mimeType: selectedFormat }
                )
                : new MediaRecorder(microphoneStream);

            audioChunks = [];
            discardRecording = false;

            mediaRecorder.ondataavailable = event => {

                if (event.data && event.data.size > 0) {
                    audioChunks.push(event.data);
                }
            };

            mediaRecorder.onerror = event => {

                console.error(
                    "Recording error:",
                    event.error
                );

                discardRecording = true;

                stopSession();

                alert("Recording failed. Please try again.");
            };

            mediaRecorder.onstop = async () => {

                const recordingBlob = new Blob(
                    audioChunks,
                    {
                        type: mediaRecorder.mimeType
                            || "audio/webm"
                    }
                );

                const mimeType =
                    recordingBlob.type || "audio/webm";

                const shouldDiscard = discardRecording;

                mediaRecorder = null;
                audioChunks = [];

                releaseMicrophone();

                if (shouldDiscard) {
                    return;
                }

                if (recordingBlob.size === 0) {

                    isProcessing = false;

                    setStatus(
                        "TAP TO BEGIN",
                        "No audio was captured. Please try again."
                    );

                    return;
                }

                await sendAudio(recordingBlob, mimeType);
            };

            isRecording = true;

            micButton.classList.add("active");

            setStatus(
                "TAP TO SEND",
                "Saathi is listening. Speak naturally."
            );

            await startVisualizer(microphoneStream);

            if (mediaRecorder) {
                mediaRecorder.start(250);
            }

        } catch (error) {

            console.error("Microphone error:", error);

            isRecording = false;
            isProcessing = false;

            releaseMicrophone();

            setStatus(
                "TAP TO BEGIN",
                "Microphone permission is needed."
            );

            alert(
                "Unable to access the microphone. Please check browser permissions."
            );
        }
    }

    // --------------------------------
    // STOP RECORDING AND SEND
    // --------------------------------

    function stopRecordingAndSend() {

        if (!isRecording || !mediaRecorder) {
            return;
        }

        isRecording = false;
        isProcessing = true;

        setStatus(
            "SAATHI IS THINKING",
            "Understanding what you said..."
        );

        if (mediaRecorder.state !== "inactive") {
            mediaRecorder.stop();
        }
    }

    // --------------------------------
    // SEND AUDIO TO GEMINI
    // --------------------------------

    async function sendAudio(blob, mimeType) {

        isProcessing = true;

        setStatus(
            "SAATHI IS THINKING",
            "Understanding your words..."
        );

        try {

            const response = await fetch(
                `${API_URL}?replyLanguage=${encodeURIComponent(
                    getReplyLanguage()
                )}`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/octet-stream",
                        "X-Audio-Mime-Type": mimeType
                    },

                    body: blob
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {

                throw new Error(
                    data.message ||
                    "Saathi could not understand the recording."
                );
            }

            if (!data.reply) {
                throw new Error(
                    "Saathi returned an empty response."
                );
            }

            isProcessing = false;

            speakReply(data.reply);

        } catch (error) {

            console.error("Voice assistant error:", error);

            isProcessing = false;

            setStatus(
                "TAP TO BEGIN",
                "Saathi couldn't connect. Please try again."
            );

            alert(error.message);
        }
    }

    // --------------------------------
    // SELECT THE ACTUAL DEVICE VOICE
    // --------------------------------

    function getSelectedSpeechVoice() {

        const voices =
            window.speechSynthesis.getVoices();

        const preference = getVoicePreference();

        const language = getVoiceLocale();

        if (preference === "en-IN-male") {

            return voices.find(voice =>
                voice.name.toLowerCase().includes("ravi")
            ) || voices.find(voice =>
                voice.lang === "en-IN"
            );
        }

        if (preference === "en-IN-female") {

            return voices.find(voice =>
                voice.name.toLowerCase().includes("heera")
            ) || voices.find(voice =>
                voice.lang === "en-IN"
            );
        }

        return voices.find(voice =>
            voice.lang.toLowerCase() === "hi-in"
        ) || voices.find(voice =>
            voice.lang.toLowerCase().startsWith("hi")
        );
    }

    // --------------------------------
    // SAATHI SPEAKS
    // --------------------------------

    function speakReply(reply) {

        if (!window.speechSynthesis) {

            isSpeaking = false;

            setStatus(
                "TAP TO BEGIN",
                "Speech output is unavailable."
            );

            alert("Speech output is not supported.");

            return;
        }

        window.speechSynthesis.cancel();

        const utterance =
            new SpeechSynthesisUtterance(reply);

        utterance.lang = getVoiceLocale();

        utterance.rate = 0.9;
        utterance.pitch = 1;

        const selectedVoice = getSelectedSpeechVoice();

        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }

        isSpeaking = true;

        setStatus(
            "SAATHI IS SPEAKING",
            "Listen to your companion."
        );

        utterance.onend = () => {

            isSpeaking = false;

            setStatus(
                "TAP TO BEGIN",
                "Tap the microphone to talk again."
            );
        };

        utterance.onerror = error => {

            console.warn("Speech output error:", error);

            isSpeaking = false;

            setStatus(
                "TAP TO BEGIN",
                "Tap the microphone to talk again."
            );
        };

        window.speechSynthesis.speak(utterance);
    }

    // --------------------------------
    // END CONVERSATION
    // --------------------------------

    function stopSession() {

        discardRecording = true;

        isRecording = false;
        isProcessing = false;
        isSpeaking = false;

        if (
            mediaRecorder &&
            mediaRecorder.state !== "inactive"
        ) {

            try {
                mediaRecorder.stop();
            } catch (error) {
                console.warn(error);
            }
        }

        window.speechSynthesis.cancel();

        releaseMicrophone();

        mediaRecorder = null;
        audioChunks = [];

        setStatus(
            "TAP TO BEGIN",
            "Your Saathi is ready whenever you are."
        );
    }

    // --------------------------------
    // BUTTON EVENTS
    // --------------------------------

    micButton.addEventListener("click", () => {

        if (isRecording) {
            stopRecordingAndSend();
        } else {
            startRecording();
        }
    });

    endCallButton.addEventListener(
        "click",
        stopSession
    );

    window.speechSynthesis?.getVoices();

    window.addEventListener(
        "beforeunload",
        stopSession
    );

    // Initial idle screen.
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    setStatus(
        "TAP TO BEGIN",
        "Your Saathi is ready whenever you are."
    );

});
