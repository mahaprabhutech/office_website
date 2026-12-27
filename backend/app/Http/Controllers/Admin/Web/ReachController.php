<?php

namespace App\Http\Controllers\Admin\Web;

use App\Http\Controllers\Controller;
use App\Support\Admin\AdminActivity;
use App\Support\Admin\ReachMap;
use Illuminate\Http\Request;

class ReachController extends Controller
{
    public function index()
    {
        return view('admin.settings.reach', ['map' => ReachMap::read(), 'countries' => config('reach_countries')]);
    }

    public function update(Request $request)
    {
        $input = $request->validate(['payload' => ['required', 'json']]);
        $map = json_decode($input['payload'], true);
        ReachMap::save(is_array($map) ? $map : []);
        AdminActivity::record('update', 'reach', null, 'Updated the world map.');

        return back()->with('success', 'World map saved.');
    }
}
