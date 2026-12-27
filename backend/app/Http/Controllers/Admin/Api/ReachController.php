<?php

namespace App\Http\Controllers\Admin\Api;

use App\Http\Controllers\Controller;
use App\Support\Admin\ReachMap;
use Illuminate\Http\Request;

class ReachController extends Controller
{
    public function index()
    {
        return response()->json(['map' => ReachMap::read(), 'countries' => config('reach_countries')]);
    }

    public function update(Request $request)
    {
        return response()->json(['map' => ReachMap::save($request->all())]);
    }
}
