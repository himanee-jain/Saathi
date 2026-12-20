
package com.saathi.app.config;

import java.security.GeneralSecurityException;
import java.security.Security;

import org.bouncycastle.jce.provider.BouncyCastleProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import nl.martijndwars.webpush.PushService;

@Configuration
public class WebPushConfig {

    @Value("${saathi.push.public-key}")
    private String publicKey;

    @Value("${saathi.push.private-key}")
    private String privateKey;

    @Value("${saathi.push.subject}")
    private String subject;

    @Bean
    public PushService pushService() throws GeneralSecurityException {

        if (Security.getProvider("BC") == null) {
            Security.addProvider(new BouncyCastleProvider());
        }

        PushService service = new PushService(publicKey, privateKey);
        service.setSubject(subject);

        return service;
    }
}
