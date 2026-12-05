<?php

use Inertia\Testing\AssertableInertia as Assert;

test('renders the landing page for guests at the root route', function () {
    makeInstitution();

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('Landing'));
});

test('shares editable school content with the landing and login pages', function () {
    makeInstitution([
        'hero_tagline' => 'Learn with purpose',
        'about_en' => 'Our story',
        'headmaster_name_en' => 'A. Headmaster',
        'headmaster_speech' => 'Welcome to our school.',
        'admission_info' => 'Apply in December.',
        'admission_guidelines' => 'Bring the previous report card.',
        'fee_notes' => 'Fees are collected monthly.',
        'lab_facilities' => 'Science and computer labs.',
        'school_facilities' => 'Library and playground.',
        'office_hours' => 'Sunday to Thursday, 9:00 AM – 3:00 PM',
        'contact_intro' => 'Visit the office for a campus tour.',
        'footer_tagline' => 'A school for every child.',
    ]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Landing')
            ->where('school.hero_tagline', 'Learn with purpose')
            ->where('school.about_en', 'Our story')
            ->where('school.headmaster_name_en', 'A. Headmaster')
            ->where('school.headmaster_speech', 'Welcome to our school.')
            ->where('school.admission_info', 'Apply in December.')
            ->where('school.admission_guidelines', 'Bring the previous report card.')
            ->where('school.fee_notes', 'Fees are collected monthly.')
            ->where('school.lab_facilities', 'Science and computer labs.')
            ->where('school.school_facilities', 'Library and playground.')
            ->where('school.office_hours', 'Sunday to Thursday, 9:00 AM – 3:00 PM')
            ->where('school.contact_intro', 'Visit the office for a campus tour.')
            ->where('school.footer_tagline', 'A school for every child.')
        );

    $this->get('/login')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('Auth/Login')
            ->where('school.contact_intro', 'Visit the office for a campus tour.')
            ->where('school.footer_tagline', 'A school for every child.')
            ->where('school.office_hours', 'Sunday to Thursday, 9:00 AM – 3:00 PM')
        );
});
