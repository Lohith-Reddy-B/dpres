package com.dpres;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.modelmapper.ModelMapper;

@SpringBootApplication
public class DpresApplication {

    public static void main(String[] args) {
        SpringApplication.run(DpresApplication.class, args);
        System.out.println("========================================");
        System.out.println("DPRES Backend Server Started Successfully!");
        System.out.println("Server running on: http://localhost:8080");
        System.out.println("API Documentation: http://localhost:8080/api");
        System.out.println("========================================");
    }

    @Bean
    public ModelMapper modelMapper() {
        return new ModelMapper();
    }
}
