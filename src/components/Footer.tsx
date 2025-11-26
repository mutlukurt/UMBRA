export default function Footer() {
    return (
        <footer className="bg-black py-12 border-t border-gray-900">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
                <div className="text-center">
                    <h2 className="text-2xl font-black text-red-600 uppercase tracking-widest mb-4">
                        UMBRA
                    </h2>
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} MUTLU KURT. Licensed under the MIT License.
                    </p>
                </div>
            </div>
        </footer>
    );
}
