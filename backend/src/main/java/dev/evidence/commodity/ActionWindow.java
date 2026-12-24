package dev.evidence.commodity;

import java.time.Instant;

final class ActionWindow {
    private ActionWindow() {}

    static boolean includes(Instant now, Instant start, Instant deadline) {
        return !now.isBefore(start) && !now.isAfter(deadline);
    }
}
