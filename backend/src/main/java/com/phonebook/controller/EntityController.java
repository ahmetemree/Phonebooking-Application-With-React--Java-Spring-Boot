package com.phonebook.controller;

import com.phonebook.model.Contact;
import com.phonebook.service.ContactService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/entity")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class EntityController {

    private final ContactService contactService;

    @PostMapping("/add")
    public ResponseEntity<Contact> addContact(@Valid @RequestBody Contact contact) {
        Contact savedContact = contactService.addContact(contact);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedContact);
    }

    @DeleteMapping("/delete/{name}")
    public ResponseEntity<Map<String, String>> deleteByName(@PathVariable String name) {
        boolean deleted = contactService.deleteByName(name);
        if (deleted) {
            return ResponseEntity.ok(Map.of("message", "Contact deleted successfully"));
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("message", "Contact not found"));
    }

    @DeleteMapping("/delete/phone/{phoneNumber}")
    public ResponseEntity<Map<String, String>> deleteByPhone(@PathVariable String phoneNumber) {
        boolean deleted = contactService.deleteByPhoneNumber(phoneNumber);
        if (deleted) {
            return ResponseEntity.ok(Map.of("message", "Contact deleted successfully"));
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("message", "Contact not found"));
    }

    @GetMapping("/list")
    public ResponseEntity<List<Contact>> getAllContacts() {
        List<Contact> contacts = contactService.getAllContacts();
        return ResponseEntity.ok(contacts);
    }

    @GetMapping("/search/{name}")
    public ResponseEntity<List<Contact>> searchByName(@PathVariable String name) {
        List<Contact> contacts = contactService.searchByName(name);
        return ResponseEntity.ok(contacts);
    }

    @GetMapping("/search/phone/{phoneNumber}")
    public ResponseEntity<List<Contact>> searchByPhone(@PathVariable String phoneNumber) {
        List<Contact> contacts = contactService.searchByPhoneNumber(phoneNumber);
        return ResponseEntity.ok(contacts);
    }
}
