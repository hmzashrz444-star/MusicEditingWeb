import React, { useState } from 'react';

export const CutPasteModal = ({ isOpen, setIsOpen }) => {

    const toggleModal = () => {
        setIsOpen(!isOpen);
    };

    const buttonArray = [
        { buttonName: 'Cut', Color: 'bg-blue-500', hoverColor: 'bg-blue-600' },
        { buttonName: 'Paste', Color: 'bg-green-500', hoverColor: 'bg-green-600' },
        { buttonName: 'Select All', Color: 'bg-red-500', hoverColor: 'bg-red-600' },
    ]

    const Buttons = ({ onClick }) => {
        return (
            <div className="flex flex-col space-y-4">

                {
                    buttonArray.map((button) => {
                        return (
                            <button key={button.buttonName} onClick={onClick} className={`px-4 py-2 ${button.Color} text-white rounded-md hover:${button.hoverColor}`}>
                                {button.buttonName}
                            </button>
                        )
                    })
                }
            </div>
        )
    }

    return (
        <>
            {
                isOpen && (
                    <div className="fixed inset-0 flex z-10 items-center justify-center bg-gray-900 bg-opacity-80">
                        <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg">
                            {/* Modal Header */}
                            <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">Copy Paste Modal</h2>

                            {/* Buttons */}
                            <Buttons />

                            {/* Close Modal Button */}
                            <div className='w-full justify-center items-center flex my-6'>

                                <button
                                    onClick={() => toggleModal()}
                                    className=" px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
                                >
                                    Close
                                </button>

                            </div>
                        </div>
                    </div>
                )
            }

        </>
    );
}
