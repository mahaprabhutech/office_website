<?php

namespace App\Http\Controllers\Admin\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class MediaController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'kind' => ['required', 'in:image,document'],
            'file' => $request->kind === 'document'
                ? ['required', 'file', 'mimes:pdf', 'max:5120']
                : ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);
        $path = $request->file('file')->store('website/media/'.now()->format('Y/m'), 'public');
        abort_unless($path, 500, 'Unable to save file.');

        return response()->json(['path' => $path], 201);
    }
}
