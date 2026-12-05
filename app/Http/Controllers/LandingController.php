<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LandingController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        if ($user = $request->user()) {
            return redirect($user->dashboardRoute());
        }

        $stats = ['students' => 0];

        try {
            $stats = [
                'students' => Student::query()->where('is_active', true)->count(),
            ];
        } catch (\Throwable) {
            // Fresh install before migrations/seeding — render with empty data.
        }

        return Inertia::render('Landing', [
            'stats' => $stats,
        ]);
    }
}
