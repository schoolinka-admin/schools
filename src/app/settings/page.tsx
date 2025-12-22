export default function SettingsPage() {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-secondary">Settings</h1>
        <p className="text-gray-500">Manage your school profile and preferences.</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-6">School Profile</h2>
        <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700 mb-1">School Name</label>
                    <input
                        type="text"
                        id="schoolName"
                        defaultValue="Springfield High School"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                </div>
                <div>
                    <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input
                        type="text"
                        id="address"
                        defaultValue="123 Education Lane, Lagos"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Official Email</label>
                    <input
                        type="email"
                        id="email"
                        defaultValue="contact@springfield.edu.ng"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        defaultValue="+234 800 123 4567"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                </div>
            </div>
            
            <div className="pt-4 border-t border-gray-100 flex justify-end">
                <button type="button" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                    Save Changes
                </button>
            </div>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-6">Admin Contact</h2>
        <div className="flex items-center gap-4 mb-6">
            <div className="h-16 w-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-xl">
                AD
            </div>
            <div>
                <p className="font-medium text-gray-900">Admin User</p>
                <p className="text-sm text-gray-500">School Administrator</p>
            </div>
            <button className="ml-auto text-sm text-primary font-medium hover:underline">Edit</button>
        </div>
        
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Email</p>
                <p className="text-gray-600">admin@schoolinka.com</p>
             </div>
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">Phone</p>
                <p className="text-gray-600">+234 900 000 0000</p>
             </div>
         </div>
      </div>

       <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Subscription</h2>
        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div>
                <p className="font-medium text-gray-900">Premium Plan</p>
                <p className="text-sm text-gray-500">Active until Dec 31, 2024</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Active</span>
        </div>
      </div>
    </div>
  );
}

