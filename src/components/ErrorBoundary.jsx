import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#FAFBF7] dark:bg-[#0f231a] p-8">
          <div className="text-center max-w-md">
            <span className="text-6xl block mb-4">🍹</span>
            <h1 className="font-heading text-2xl font-bold text-[#2d4a3e] dark:text-white mb-2">
              Something went wrong
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mb-6">
              Please refresh the page to try again.
            </p>
            <button onClick={() => window.location.reload()}
              className="px-8 py-3 bg-[#74a892] text-white font-bold rounded-full hover:bg-[#5c8a75] transition-colors cursor-pointer">
              Refresh Page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
