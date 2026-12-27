<?php

namespace App\Http\Controllers\Admin\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\Enquiry;
use App\Models\Job;
use App\Models\JobApplication;
use App\Models\Project;
use App\Models\Quotation;
use App\Models\Service;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __invoke(Request $request)
    {
        $role = $request->user()->role;
        $full = in_array($role, ['super_admin', 'admin', 'viewer'], true);
        $metrics = [];
        $result = [];
        $pending = [];
        if ($full || $role === 'editor') {
            $metrics += ['services' => Service::count(), 'projects' => Project::count(), 'team' => TeamMember::count(),
                'published_posts' => BlogPost::released()->count(), 'posts' => BlogPost::count(),
                'testimonials' => Testimonial::count()];
            $result['projects'] = Project::orderBy('sort_order')->orderBy('id')->take(5)->get(['id', 'title', 'category', 'project_status', 'slug', 'active', 'featured', 'cover_image', 'logo_image', 'updated_at']);
        }
        if ($full || $role === 'sales') {
            $metrics += ['new_enquiries' => Enquiry::where('status', 'new')->count(), 'enquiries' => Enquiry::count(), 'quotations' => Quotation::count()];
            $pending += ['enquiries' => $metrics['new_enquiries'], 'quotations' => Quotation::where('status', 'received')->count()];
            $result['recent_enquiries'] = Enquiry::latest()->take(8)->get(['id', 'name', 'service', 'status', 'created_at']);
            $result['recent_quotations'] = Quotation::latest()->take(5)->get(['id', 'name', 'project_type', 'status', 'created_at']);
        }
        if ($full || $role === 'hr') {
            $metrics += ['job_applications' => JobApplication::count(), 'jobs' => Job::count()];
            $pending['job-applications'] = JobApplication::where('status', 'received')->count();
            $result['recent_applications'] = JobApplication::with('job:id,title')->latest()->take(5)->get(['id', 'name', 'job_id', 'status', 'created_at']);
        }

        return response()->json($result + compact('metrics', 'pending'));
    }
}
