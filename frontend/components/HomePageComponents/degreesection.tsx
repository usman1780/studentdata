import React from "react";

const DegreeSection = () => {
    return (
        <>
            <div className="px-5 py-5 md:py-10 md:px-20 lg:grid-cols-3 lg:py-10 lg:px-20 dark:bg-gray-900 m-auto">
                <h2 className="text-5xl text-center">Admissions</h2>

                <div className="grid grid-cols-1 md:grid-cols-3">
                    <div className="item1 py-5">
                        <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-2xl h-50">
                            <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">Undergraduate Admissions</h5>
                            <p className="text-body mb-6">Information related to Undergraduate Admissions</p>
                            <a href="#" className="inline-flex text-center items-center text-white bg-gray-950 hover:bg-gray-800 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-3xl text-sm px-4 py-2.5">
                                Learn More
                            </a>
                        </div>
                    </div>
                    <div className="item2 py-5">
                        <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-2xl h-50">
                            <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">Graduate Admissions</h5>
                            <p className="text-body mb-6">Information related to Graduate Admissions</p>
                            <a href="#" className="inline-flex items-center text-white bg-gray-950 hover:bg-gray-800 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-3xl text-sm px-4 py-2.5">
                                Learn More
                            </a>
                        </div>
                    </div>
                    <div className="item3 py-5">
                        <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-2xl h-50">
                            <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">PhD Programs</h5>
                            <p className="text-body mb-6">Information related to PhD Admissions</p>
                            <a href="#" className="inline-flex items-center text-white bg-gray-950 hover:bg-gray-800 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-3xl text-sm px-4 py-2.5">
                                Learn More
                            </a>
                        </div>
                    </div>
                    <div className="item3 py-5">
                        <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-2xl h-45">
                            <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">Fee Structure</h5>
                            <p className="text-body mb-6">Information related to Fee Structure</p>
                            <a href="#" className="inline-flex items-center text-white bg-gray-950 hover:bg-gray-800 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-3xl text-sm px-4 py-2.5">
                                Learn More
                            </a>
                        </div>
                    </div>
                    <div className="item4 py-5">
                        <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-2xl h-45">
                            <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">How to Apply?</h5>
                            <p className="text-body mb-6">Admission procedure in 12 easy steps</p>
                            <a href="#" className="inline-flex items-center text-white bg-gray-950 hover:bg-gray-800 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-3xl text-sm px-4 py-2.5">
                                Learn More
                            </a>
                        </div>
                    </div>
                    <div className="item5 py-5">
                        <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-2xl h-45">
                            <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">Apply Now!</h5>
                            <p className="text-body mb-6">Apply now by visiting the admissions website</p>
                            <a href="#" className="inline-flex items-center text-white bg-gray-950 hover:bg-gray-800 focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-3xl text-sm px-4 py-2.5">
                                Learn More
                            </a>
                        </div>
                    </div>
                </div>
                <button className="block mx-auto text-2xl bg-gray-950 px-10 py-5 rounded-4xl hover:bg-gray-800">More About Admissions</button>
            </div>
        </>
    );
}
export default DegreeSection