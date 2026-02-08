package com.phonebook.service;

import com.phonebook.model.Contact;
import com.phonebook.repository.ContactRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class ContactService {

    private static final Logger logger = LoggerFactory.getLogger(ContactService.class);
    
    private final ContactRepository contactRepository;

    public Contact addContact(Contact contact) {
        logger.info("Adding new contact: {} {}", contact.getName(), contact.getSurname());
        return contactRepository.save(contact);
    }

    public boolean deleteByName(String name) {
        logger.info("Attempting to delete contact by name: {}", name);
        Optional<Contact> contact = contactRepository.findByNameIgnoreCase(name);
        if (contact.isPresent()) {
            contactRepository.delete(contact.get());
            logger.info("Contact deleted successfully: {}", name);
            return true;
        }
        logger.warn("Contact not found for deletion: {}", name);
        return false;
    }

    public boolean deleteByPhoneNumber(String phoneNumber) {
        logger.info("Attempting to delete contact by phone: {}", phoneNumber);
        Optional<Contact> contact = contactRepository.findByPhoneNumber(phoneNumber);
        if (contact.isPresent()) {
            contactRepository.delete(contact.get());
            logger.info("Contact deleted successfully by phone: {}", phoneNumber);
            return true;
        }
        logger.warn("Contact not found for deletion by phone: {}", phoneNumber);
        return false;
    }

    @Transactional(readOnly = true)
    public List<Contact> getAllContacts() {
        logger.info("Fetching all contacts");
        return contactRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Contact> searchByName(String name) {
        logger.info("Searching contacts by name: {}", name);
        return contactRepository.findByNameContainingIgnoreCase(name);
    }

    @Transactional(readOnly = true)
    public List<Contact> searchByPhoneNumber(String phoneNumber) {
        logger.info("Searching contacts by phone: {}", phoneNumber);
        return contactRepository.findByPhoneNumberContaining(phoneNumber);
    }
}
