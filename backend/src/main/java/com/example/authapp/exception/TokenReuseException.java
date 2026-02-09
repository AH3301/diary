package com.example.authapp.exception;

public class TokenReuseException extends RuntimeException{
    public TokenReuseException(String message){
        super(message);
    }
}
