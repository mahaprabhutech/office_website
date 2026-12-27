<?php

namespace App\Http\Controllers\Admin\Api;

use App\Http\Controllers\Controller;
use App\Models\Enquiry;
use App\Support\Admin\RecordList;
use Illuminate\Http\Request;

class EnquiryController extends Controller
{
    public function index()
    {
        return RecordList::page(Enquiry::with('assignee:id,name')->latest(), ['name', 'email', 'mobile', 'service', 'company'], 'status', 30);
    }

    public function show(Enquiry $enquiry)
    {
        return $enquiry->load('assignee:id,name');
    }

    public function update(Request $request, Enquiry $enquiry)
    {
        $enquiry->update($request->validate([
            'status' => ['sometimes', 'in:new,contacted,qualified,converted,closed'],
            'assigned_to' => ['nullable', 'exists:users,id'],
            'follow_up_at' => ['nullable', 'date'],
            'internal_notes' => ['nullable', 'string', 'max:5000'],
        ]));

        return $enquiry->fresh('assignee:id,name');
    }
}
