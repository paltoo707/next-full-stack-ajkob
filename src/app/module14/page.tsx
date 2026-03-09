'use client'

import { useActionState } from "react"
import { calculate, CalculatorState } from "./action"

const intialState: CalculatorState = {
    result: null,
    error: null,
    number1: '',
    number2: '',
    operator: '+'
}

export default function CalculatePage() {
    const [state, formAction, isPeniding] = useActionState(calculate, intialState)

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-g ray-900 text-white p-4">
            <div className="w-full max-w-md bg-gray-800 p-8 rounded-lg shadow-xl">
                <h1 className="text-3xl font-bold mb-6 text-blue-400">
                    Server Action Calculator
                </h1>

                <form action={formAction} className="space-y-4">
                    <div className="flex flex-col">
                        <label className="mb-1 text-sm text-gray-400">Number 1</label>
                        <input
                            name="number1"
                            type="number"
                            defaultValue={state.number1}
                            required
                            className="p-3 bg-gray-700 border border-gray-600 rounded hover:outline-none focus:border-blue-500 transition-colors"
                            placeholder="Enter first number"
                        />
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-1 text-sm text-gray-400">Operator</label>
                        <select
                            name="operator"
                            defaultValue={state.operator}
                            className="p-3 bg-gray-700 border border-gray-600 rounded focus:outline-none focus:border-blue-500 transition-colors"
                        >
                            <option value="+">+</option>
                            <option value="-">-</option>
                            <option value="*">*</option>
                            <option value="/">/</option>
                        </select>
                    </div>
                    <div className="flex flex-col">
                        <label className="mb-1 text-sm text-gray-400">Number 2</label>
                        <input
                            name="number2"
                            type="number"
                            defaultValue={state.number2}
                            required
                            className="p-3 bg-gray-700 border border-gray-600 rounded hover:outline-none focus:border-blue-500 transition-colors"
                            placeholder="Enter second number"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-3 rounded hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isPeniding ? 'Calculating...' : 'Calculate'}
                    </button>

                    {state.error && (
                        <div className="mt-6 p-4 bg-red-500/50 border border-red-500 text-red-200 rounded text-center animate-pulse">
                            {state.error}
                        </div>
                    )}

                    {state.result && (
                        <div className="mt-6 p-4 bg-green-900/50 border border-green-500 text-green-200 rounded text-center">
                            <span className="text-gray-400 text-sm block mb-1">Result</span>
                            <span className="text-3xl font-bold">{state.result}</span>
                        </div>
                    )}
                </form>
            </div>
        </div>
    )
}