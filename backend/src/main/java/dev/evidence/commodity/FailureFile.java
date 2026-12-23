package dev.evidence.commodity;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;

@Component
class FailureFile {
    private final Path path;

    FailureFile(@Value("${RFP_FAILURE_FILE:}") String file) {
        path = file.isBlank() ? null : Path.of(file);
    }

    String code() {
        if (path == null) return "";
        try {
            return Files.readString(path).strip();
        } catch (IOException e) {
            throw new UncheckedIOException(e);
        }
    }
}
