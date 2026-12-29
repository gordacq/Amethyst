<?php

use Inertia\Testing\AssertableInertia as Assert;

it('renders the projects page', function () {
    $this->get('/projects')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('projects/index'));
});
