<?php

// Laravel applies the /api prefix and API middleware to each group.
require __DIR__.'/website/api.php';
require __DIR__.'/admin/auth.php';
require __DIR__.'/admin/api.php';
