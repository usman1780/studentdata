<?php

namespace Database\Seeders;

use App\Models\StudentData;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);
        StudentData::create([
            'Full_Name' => 'Muhammad Usman Jameel',
            'Father_Name' => 'Shahid jamil',
            'Phone_Number'=> '03022071206',
            'Email' => 'imusman1234@gmail.com',
            'CGPA'=> '3.5',
            'Age' => '24',
            'Degree_Name' => 'BSCS'
        ]);
    }
}
