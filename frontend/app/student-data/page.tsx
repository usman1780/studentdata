"use client"
import Footer from "@/components/PartialComponents/footer";
import Header from "@/components/PartialComponents/header";
import axios from "@/lib/axios";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const StudentData = () => {
    type Student = {
        id: number;
        Full_Name: string;
        Father_Name: string;
        Phone_Number: string;
        Email: string;
        CGPA: string;
        Age: number;
        Degree_Name: string;
    };
    const router = useRouter();
    const [stData, setStData] = useState<Student[]>([]);

    useEffect(() => {
        fetchStudentData();
    }, []);

    function fetchStudentData() {
        let url = '/api/students-data/'
        axios.get(url).then((response) => {
            setStData(response.data);
            console.log(setStData);
        });
    }
    
    function deleteStData (id:number)
    {
        axios.delete(`/api/students-data/${id}`).then(()=>{
            setStData(prev => prev.filter((student) => student.id !==id));
        })
        .catch((err) =>{
            console.error("Delete Failed", err);
        })
    }


    return (
        <>
            <Header />
            <div className="py-10 px-5">
                <h2 className="text-center text-6xl pb-10">Student Data</h2>

                <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default rounded-2xl">
                    <table className="w-full text-sm text-left rtl:text-right text-body">
                        <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
                            <tr className="bg-gray-500 text-black [&>*]:font-bold [&>*]:px-6 [&>*]:py-3 [&>*]:border-r-1 [&>*]:border-white">
                                <th scope="col">
                                    Student Name
                                </th>
                                <th scope="col">
                                    Father Name
                                </th>
                                <th scope="col">
                                    Phone Number
                                </th>
                                <th scope="col">
                                    Email
                                </th>
                                <th scope="col">
                                    CGPA
                                </th>
                                <th scope="col">
                                    AGE
                                </th>
                                <th scope="col">
                                    Degree Name
                                </th>
                                <th scope="col">
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {stData.map((stdata: any, index: number) => (
                                <tr className="px-6 py-3 border-b-1" key={index}>
                                    <td className="px-6 py-3 border-r-1">{stdata.Full_Name}</td>
                                    <td className="px-6 py-3 border-r-1">{stdata.Father_Name}</td>
                                    <td className="px-6 py-3 border-r-1">{stdata.Phone_Number}</td>
                                    <td className="px-6 py-3 border-r-1">{stdata.Email}</td>
                                    <td className="px-6 py-3 border-r-1">{stdata.CGPA}</td>
                                    <td className="px-6 py-3 border-r-1">{stdata.Age}</td>
                                    <td className="px-6 py-3 border-r-1">{stdata.Degree_Name}</td>
                                    <td className="px-6 py-3 border-r-1">
                                        <button onClick={() => router.push(`/add-data?id=${stdata.id}`)}
                                            className="bg-green-700 px-2 py-1 rounded-[3px] ml-2 hover:bg-green-900 ">
                                            Edit
                                        </button>
                                        <button onClick={() => deleteStData(stdata.id)} className="bg-red-600 px-2 py-1 rounded-[3px] hover:bg-red-800 ml-2">Delete</button>
                                    </td>
                                </tr>
                            ))}

                            <tr className="px-6 py-3"></tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default StudentData