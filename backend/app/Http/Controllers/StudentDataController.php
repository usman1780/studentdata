<?php

namespace App\Http\Controllers;

use App\Models\StudentData;
use Illuminate\Http\Request;

class StudentDataController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(StudentData::latest()->get());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        StudentData::create([
            'Full_Name' => $request->full_name,
            'Father_Name' => $request->father_name,
            'Phone_Number' => $request->phone_number,
            'Email' => $request->email,
            'CGPA' => $request->cgpa,
            'Age' => $request->age,
            'Degree_Name' => $request->degree_name
        ]);

        return response()->json($request->all());
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        // return response()->json($studentData);
        $student = StudentData::find($id);
        if (!$student) {
            return response()->json([
                'message' => 'Student data is not found'
            ], 404);
        }

        return response()->json($student);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request)
    {
        $studentData = StudentData::find($request->id);
        // dd($request->all());
        // dd($studentData);
        $studentData->update([
            'Full_Name'    => $request->full_name,
            'Father_Name'  => $request->father_name,
            'Phone_Number' => $request->phone_number,
            'Email'        => $request->email,
            'Age'          => $request->age,
            'CGPA'         => $request->cgpa,
            'Degree_Name'  => $request->degree_name,
        ]);

        $studentData->refresh(); // Reload the updated model from DB
        return response()->json([
            'message' => 'Student data updated successfully',
            'data' => $studentData
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $student = StudentData::find($id);
        if(!$student)
        {
            return
                response()->json([
                    'message'=>'records not found',
                    'delete_id' => 'Null'
                ], 404);
        }
        $student->delete();
        return response()->json([
            'message'=>'records has been deleted',
            'delete_id'=> $id
        ]);
    }
}
