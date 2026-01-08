const root = ReactDOM.createRoot(document.getElementById("root"))

const App = () => {
    const [count, setCount] = React.useState(1)
    return React.createElement(
        "button",
        {
            onClick: () => setCount(prev => prev + 1)
        },
        count
    )
}

root.render(React.createElement(App))