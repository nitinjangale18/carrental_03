package com.carrental.demo.service;

import org.springframework.stereotype.Service;

import com.carrental.demo.model.User;
import com.carrental.demo.repo.UserRepository;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<User> getAllCustomers() {
        return userRepository.findByRole("CUSTOMER");
    }
}
