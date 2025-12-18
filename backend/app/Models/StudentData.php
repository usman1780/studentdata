<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StudentData extends Model
{
    protected $fillable = [
    'Full_Name', 'Father_Name', 'Phone_Number', 'Email', 'Age', 'CGPA', 'Degree_Name'
];
}
