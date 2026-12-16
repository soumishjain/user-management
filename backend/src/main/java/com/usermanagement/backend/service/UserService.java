package com.usermanagement.backend.service;

import com.usermanagement.backend.dto.UserRequest;
import com.usermanagement.backend.dto.UserResponse;
import com.usermanagement.backend.entity.User;
import com.usermanagement.backend.exception.DuplicateEmailException;
import com.usermanagement.backend.exception.UserNotFoundException;
import com.usermanagement.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    // Get all users with search, sorting and pagination
    public Page<UserResponse> getAllUsers(
            String search, int page, int size, String sortDir) {

        Sort.Direction direction = sortDir.equalsIgnoreCase("desc")
                ? Sort.Direction.DESC
                : Sort.Direction.ASC;

        Sort sort = Sort.by(direction, "name")
                .and(Sort.by("id"));

        Pageable pageable = PageRequest.of(page, size, sort);

        Page<User> users;

        if (search == null || search.isBlank()) {
            users = userRepository.findAll(pageable);
        } else {
            search = search.trim();

            users = userRepository
                    .findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
                            search, search, pageable
                    );
        }

        return users.map(this::mapToResponse);
    }

    // Get user by ID
    public UserResponse getUserById(Long id) {

        User user = findUser(id);

        return mapToResponse(user);
    }

    // Create user
    @Transactional
    public UserResponse createUser(UserRequest request) {

        String email = normalizeEmail(request.getEmail());

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateEmailException(
                    "User with this email already exists"
            );
        }

        User user = new User();

        mapToEntity(request, user);

        User savedUser = userRepository.save(user);

        return mapToResponse(savedUser);
    }

    // Update user
    @Transactional
    public UserResponse updateUser(Long id, UserRequest request) {

        User user = findUser(id);

        String email = normalizeEmail(request.getEmail());

        if (userRepository.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw new DuplicateEmailException(
                    "User with this email already exists"
            );
        }

        mapToEntity(request, user);

        User updatedUser = userRepository.saveAndFlush(user);

        return mapToResponse(updatedUser);
    }

    // Delete user
    @Transactional
    public void deleteUser(Long id) {

        User user = findUser(id);

        userRepository.delete(user);
    }

    // Helper method to find user
    private User findUser(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException(
                        "User not found with ID: " + id
                ));
    }

    // Request DTO to Entity
    private void mapToEntity(UserRequest request, User user) {

        user.setName(request.getName().trim());
        user.setEmail(normalizeEmail(request.getEmail()));
        user.setPhone(request.getPhone());
        user.setRole(request.getRole());
        user.setStatus(request.getStatus());
    }

    private UserResponse mapToResponse(User user) {

        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.getStatus(),
                user.getCreatedAt(),
                user.getUpdatedAt()
        );
    }

    private String normalizeEmail(String email) {

        return email.trim().toLowerCase(Locale.ROOT);
    }
}