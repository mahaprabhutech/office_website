<?php

namespace App\Http\Controllers\Admin\Api;

use App\Http\Controllers\Controller;
use App\Models\JobApplication;
use App\Support\Admin\RecordList;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class JobApplicationController extends Controller
{
    public function index()
    {
        return RecordList::page(JobApplication::with('job:id,title')->latest(), ['name', 'email', 'mobile'], 'status', 30);
    }

    public function show(JobApplication $jobApplication)
    {
        return $jobApplication->load('job:id,title');
    }

    public function update(Request $request, JobApplication $jobApplication)
    {
        $jobApplication->update($request->validate([
            'status' => ['sometimes', 'in:received,shortlisted,interview,selected,rejected'],
            'internal_notes' => ['nullable', 'string', 'max:5000'],
        ]));

        return $jobApplication->fresh('job:id,title');
    }

    public function resume(JobApplication $jobApplication)
    {
        abort_unless(Storage::disk('local')->exists($jobApplication->resume), 404, 'Resume file not found.');

        return Storage::disk('local')->download($jobApplication->resume);
    }
}
