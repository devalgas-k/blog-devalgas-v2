package com.devalgas.service.custom;

import java.time.Clock;
import java.time.Duration;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Small in-memory sliding-window limiter (one instance per protected action).
 * Enough for a single application instance; replace with a shared store if the application is scaled out.
 */
public class RateLimiterExt {

    private static final int MAX_TRACKED_KEYS = 10_000;

    private final int maxRequests;
    private final long windowMillis;
    private final Clock clock;
    private final Map<String, Deque<Long>> hits = new ConcurrentHashMap<>();

    public RateLimiterExt(int maxRequests, Duration window, Clock clock) {
        this.maxRequests = maxRequests;
        this.windowMillis = window.toMillis();
        this.clock = clock;
    }

    /**
     * Records a request for {@code key} and tells whether it is allowed.
     */
    public boolean tryAcquire(String key) {
        long now = clock.millis();
        if (hits.size() > MAX_TRACKED_KEYS) {
            hits.entrySet().removeIf(entry -> isExpired(entry.getValue(), now));
        }
        Deque<Long> deque = hits.computeIfAbsent(key, k -> new ArrayDeque<>());
        synchronized (deque) {
            while (!deque.isEmpty() && now - deque.peekFirst() >= windowMillis) {
                deque.pollFirst();
            }
            if (deque.size() >= maxRequests) {
                return false;
            }
            deque.addLast(now);
            return true;
        }
    }

    private boolean isExpired(Deque<Long> deque, long now) {
        synchronized (deque) {
            return deque.isEmpty() || now - deque.peekLast() >= windowMillis;
        }
    }
}
