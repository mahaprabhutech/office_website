@extends('admin.layouts.app')
@section('title','World Map')
@section('page-title','World Map')
@section('content')
<div class="page-heading">
 <div><span class="page-kicker">Website · Homepage</span><h2>World map</h2>
 <p>Publish confirmed user locations. Choose a country to set an approximate pin or enter your own regional coordinates.</p></div>
 <a class="button button-outline" href="{{route('admin.settings.index')}}#settings-world-map-text">Edit introduction</a>
</div>
@if($errors->any())
 <div role="alert" class="alert alert-danger">{{ $errors->first() }}</div>
@endif
<form id="world-form" method="post" action="{{route('admin.reach.update')}}">
 @csrf
 @method('PUT')
 <input type="hidden" name="payload" id="world-payload">
 <section class="panel settings-group">
 <div class="form-grid">
 <div class="form-group"><label for="map-enabled">Homepage section</label><select id="map-enabled"><option value="1">Show map</option><option value="0">Hide map</option></select></div>
 <div class="form-group"><label for="map-date">Reporting date (optional)</label><input id="map-date" type="date"></div>
 </div>
 <p>Use a single country total or name each region separately. Leave the user count blank to withhold it. Never enter a personal address. The gold Odisha marker is the company base.</p>
 <div id="map-rows"></div>
 <button type="button" id="add-region" class="button button-outline">+ Add location</button>
 </section>
 <div class="sticky-save">
 <span>Changes take effect when you save.</span>
 <button type="submit" id="save-map" disabled class="button button-primary">Save map</button>
 </div>
</form>
<template id="region-template">
 <fieldset class="form-grid" style="margin:18px 0;border:1px solid var(--line);border-radius:14px;padding:20px">
 <legend>Location</legend>
 <label class="form-group">Country or territory<select data-key="country" required></select></label>
 <label class="form-group">Region or city (optional)<input data-key="region" maxlength="70"></label>
 <label class="form-group">Latitude<input data-key="lat" type="number" step="any" min="-60" max="86" required></label>
 <label class="form-group">Longitude<input data-key="lng" type="number" step="any" min="-180" max="180" required></label>
 <label class="form-group">Users (optional)<input data-key="users" type="number" min="1" max="1000000000" step="1"></label>
 <label class="form-group">Visibility<select data-key="visible"><option value="1">Visible</option><option value="0">Hidden</option></select></label>
 <button type="button" class="button button-outline">Remove location</button>
 </fieldset>
</template>
@endsection
@push('scripts')
<script>
(()=>{
 const saved={{ Illuminate\Support\Js::from($map) }};
 const countries={{ Illuminate\Support\Js::from($countries) }};
 const prior={{ Illuminate\Support\Js::from(old('payload')) }};
 let model=saved;
 if(prior){try{const parsed=JSON.parse(prior);if(parsed.revision===saved.revision&&Array.isArray(parsed.locations))model=parsed}catch{}}
 const byId=id=>document.getElementById(id);
 const rows=byId('map-rows');
 byId('map-enabled').value=model.enabled?'1':'0';
 byId('map-date').value=model.as_of||'';
 function append(point) {
 const row=byId('region-template').content.firstElementChild.cloneNode(true);
 const field=k=>row.querySelector('[data-key="'+k+'"]');
 for(const [id,c] of Object.entries(countries))field('country').add(new Option(c.name,id));
 for(const k of ['country','region','lat','lng','users'])field(k).value=point[k]??'';
 field('visible').value=point.visible?'1':'0';
 field('country').onchange=()=>{const c=countries[field('country').value];field('lat').value=c.lat;field('lng').value=c.lng;field('region').value=''};
 row.querySelector('button').onclick=()=>{if(confirm('Remove this location when you save?'))row.remove()};
 rows.append(row);
 }
 for(const point of model.locations)append(point);
 byId('add-region').onclick=()=>{if(rows.children.length<250)append({...countries.IND,country:'IND',visible:true})};
 byId('world-form').onsubmit=()=>{
 const locations=Array.from(rows.children,row=>{
 const entry=Object.fromEntries([...row.querySelectorAll('[data-key]')].map(field=>[field.dataset.key,field.value.trim()]));
 return {...entry,visible:entry.visible==='1',users:entry.users||null};
 });
 byId('world-payload').value=JSON.stringify({locations,enabled:byId('map-enabled').value==='1',as_of:byId('map-date').value||null,revision:model.revision});
 };
 byId('save-map').disabled=false;
})();
</script>
@endpush
