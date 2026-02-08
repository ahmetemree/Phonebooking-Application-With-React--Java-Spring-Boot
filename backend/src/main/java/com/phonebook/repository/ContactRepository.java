package com.phonebook.repository;

import com.phonebook.model.Contact;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ContactRepository extends JpaRepository<Contact, Long> {

    List<Contact> findByNameContainingIgnoreCase(String name);
    
    Optional<Contact> findByNameIgnoreCase(String name);
    
    Optional<Contact> findByPhoneNumber(String phoneNumber);
    
    List<Contact> findByPhoneNumberContaining(String phoneNumber);
}
