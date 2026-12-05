<?php

use App\Enums\UserRole;
use App\Models\Institution;
use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

function schoolAdmin(): User
{
    return User::factory()->create(['role' => UserRole::ADMIN]);
}

/**
 * @return array<string, mixed>
 */
function schoolPayload(array $overrides = []): array
{
    return array_merge([
        'name_en' => 'Test High School',
        'name_bn' => 'টেস্ট উচ্চ বিদ্যালয়',
        'eiin_number' => 123456,
        'board_affiliation' => 'Dhaka',
        'mpo_status' => true,
    ], $overrides);
}

it('uploads and stores the school logo', function () {
    Storage::fake('public');
    makeInstitution();

    $this->actingAs(schoolAdmin())
        ->put('/admin/settings/school', schoolPayload([
            'logo' => UploadedFile::fake()->image('logo.png', 200, 200),
        ]))
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $school = Institution::current();

    expect($school->logo_path)->not->toBeNull()
        ->and(Storage::disk('public')->exists($school->logo_path))->toBeTrue()
        ->and($school->logoUrl())->toContain('storage/'.$school->logo_path);
});

it('removes the school logo when requested', function () {
    Storage::fake('public');
    makeInstitution();

    $school = Institution::current();
    $path = UploadedFile::fake()->image('logo.png')->store('school', 'public');
    $school->forceFill(['logo_path' => $path])->save();
    Institution::forgetCurrentCache();

    $this->actingAs(schoolAdmin())
        ->put('/admin/settings/school', schoolPayload([
            'remove_logo' => true,
        ]))
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect(Institution::current()->logo_path)->toBeNull()
        ->and(Storage::disk('public')->exists($path))->toBeFalse();
});

it('updates the eiin number from the settings form', function () {
    makeInstitution();

    $this->actingAs(schoolAdmin())
        ->put('/admin/settings/school', schoolPayload([
            'eiin_number' => 654321,
        ]))
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    expect(Institution::current()->eiin_number)->toBe(654321);
});

it('shows logo url and eiin on the portal login page', function () {
    makeInstitution();

    $school = Institution::current();
    $school->forceFill(['logo_path' => 'school/logo.png'])->save();
    Institution::forgetCurrentCache();

    $this->get('/login')
        ->assertSuccessful()
        ->assertInertia(fn ($page) => $page
            ->component('Auth/Login')
            ->where('school.logo_url', '/storage/school/logo.png')
            ->whereNot('school.eiin_number', null)
        );
});

it('renders the admin settings page with mandatory institution management data', function () {
    makeInstitution([
        'name_en' => 'Dhaka Muslim High School',
        'eiin_number' => 108201,
    ]);

    $this->actingAs(schoolAdmin())
        ->get('/admin/settings')
        ->assertSuccessful()
        ->assertInertia(fn ($page) => $page
            ->component('Admin/Settings')
            ->has('school')
            ->where('school.name_en', 'Dhaka Muslim High School')
            ->where('school.eiin_number', 108201)
        );
});

it('updates the institution settings directly from /admin/settings', function () {
    makeInstitution();

    $this->actingAs(schoolAdmin())
        ->put('/admin/settings', schoolPayload([
            'name_en' => 'Renamed Central Academy',
            'eiin_number' => 999888,
            'board_affiliation' => 'Rajshahi',
        ]))
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $updated = Institution::current();
    expect($updated->name_en)->toBe('Renamed Central Academy')
        ->and($updated->eiin_number)->toBe(999888)
        ->and($updated->board_affiliation)->toBe('Rajshahi');
});

it('stores an editable portal brand name separate from the institution name', function () {
    makeInstitution();

    $this->actingAs(schoolAdmin())
        ->put('/admin/settings', schoolPayload([
            'brand_name_en' => 'Pathshala SMS',
            'brand_name_bn' => 'পাঠশালা এসএমএস',
        ]))
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $school = Institution::current();

    expect($school->brandNameEn())->toBe('Pathshala SMS')
        ->and($school->brandNameBn())->toBe('পাঠশালা এসএমএস')
        ->and($school->toPublicArray()['brand_name_en'])->toBe('Pathshala SMS');

    auth()->logout();

    $this->get('/login')->assertInertia(fn ($page) => $page
        ->where('school.brand_name_en', 'Pathshala SMS')
        ->where('school.brand_name_bn', 'পাঠশালা এসএমএস')
    );
});

it('falls back to the institution name when the brand name is blank', function () {
    makeInstitution(['name_en' => 'Test School', 'name_bn' => 'টেস্ট স্কুল']);

    $school = Institution::current();

    expect($school->brandNameEn())->toBe('Test School')
        ->and($school->brandNameBn())->toBe('টেস্ট স্কুল');
});

it('updates public website content and the headmaster photo from settings', function () {
    Storage::fake('public');
    makeInstitution();

    $this->actingAs(schoolAdmin())
        ->put('/admin/settings', schoolPayload([
            'hero_tagline' => 'A new tagline',
            'about_en' => 'About the school in English.',
            'office_hours' => 'Sunday to Thursday, 9:00 AM – 3:00 PM',
            'headmaster_photo' => UploadedFile::fake()->image('headmaster.jpg', 200, 200),
        ]))
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $school = Institution::current();

    expect($school->hero_tagline)->toBe('A new tagline')
        ->and($school->about_en)->toBe('About the school in English.')
        ->and($school->office_hours)->toBe('Sunday to Thursday, 9:00 AM – 3:00 PM')
        ->and($school->headmaster_photo_path)->not->toBeNull();

    Storage::disk('public')->assertExists($school->headmaster_photo_path);
});

it('redirects old /admin/settings/school to /admin/settings', function () {
    makeInstitution();

    $this->actingAs(schoolAdmin())
        ->get('/admin/settings/school')
        ->assertRedirect(route('admin.settings'));
});
