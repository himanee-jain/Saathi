
package com.saathi.app.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ScamCheckRequest(

        @NotBlank(message = "Please provide content to analyse.")
        @Size(max = 5000, message = "Content cannot exceed 5000 characters.")
        String content,

        @Size(max = 50, message = "Language name is too long.")
        String language

) {}
