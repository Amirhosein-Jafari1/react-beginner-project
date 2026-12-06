export default function Header() {
    const today = new Date();

    const date =
        today.toLocaleDateString("fa-IR", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });

    return (
        <div className="fixed top-0 left-0 pr-24 md:pr-64 bg-white dark:bg-[#211D35] w-full h-16">
            <div className="flex justify-between items-center h-full p-5">
                <div>
                    <h1 className="text-sm md:text-lg">امروز {date}</h1>
                </div>
                <div className="flex items-center gap-2">
                    <div className="hidden md:inline-block">
                        <h1 className="md:text-md text-sm">مدیر سیستم</h1>
                        <p className="text-sm">Amirhosein</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-violet-500 dark:bg-violet-400 flex items-center justify-center text-white shadow text-md">A</div>
                </div>
            </div>
        </div>
    )
}