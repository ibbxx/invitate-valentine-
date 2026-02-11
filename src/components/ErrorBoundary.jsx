import React from 'react'
import StaticBackground from './StaticBackground'

export default class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError(error) {
        return { hasError: true }
    }

    componentDidCatch(error, errorInfo) {
        console.error("WebGL Error caught:", error, errorInfo)
    }

    render() {
        if (this.state.hasError) {
            return <StaticBackground />
        }

        return this.props.children
    }
}
