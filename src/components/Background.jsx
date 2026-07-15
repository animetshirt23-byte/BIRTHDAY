
function Background() {
    return (
        <div className="bg-[#05093D] fixed inset-0">
            <div className="noise fixed inset-0" />
            <div className="fixed top-[-25%] left-1/2 -translate-x-1/2 w-full h-[40%] bg-black/80 blur-[110px] rounded-full pointer-events-none"></div>
            <div className="fixed bottom-[-25%] left-1/2 -translate-x-1/2 w-full h-[40%] bg-black/80 blur-[110px] rounded-full pointer-events-none"></div>

            <div className="fixed inset-0 bg-[linear-gradient(rgba(206,177,100,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,177,100,0.04)_1px,transparent_1px)] bg-size-[60px_60px]" />
        </div>
    )
}

export default Background
