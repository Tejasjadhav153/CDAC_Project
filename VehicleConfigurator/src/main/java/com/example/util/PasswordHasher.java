package com.example.util;

import org.mindrot.jbcrypt.BCrypt;

public class PasswordHasher {
    private static final int LOG_ROUNDS = 10;

    public static String hash(String plain) {
        return BCrypt.hashpw(plain, BCrypt.gensalt(LOG_ROUNDS));
    }

    public static boolean matches(String plain, String hashed) {
        if (plain == null || hashed == null) return false;
        return BCrypt.checkpw(plain, hashed);
    }
}
