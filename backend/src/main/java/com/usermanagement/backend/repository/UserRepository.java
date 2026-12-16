package com.usermanagement.backend.repository;

import com.usermanagement.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository
        extends JpaRepository<User, Long> {

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCaseAndIdNot(
        String email, Long id
    );

    Page<User> findByNameContainingIgnoreCaseOrEmailContainingIgnoreCase(
        String name,
        String email,
        Pageable pageable
    );
}