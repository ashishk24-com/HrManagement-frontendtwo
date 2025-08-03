import React, { useState, useEffect, useCallback } from 'react';
// Removed Firebase imports as we are shifting to a custom Spring Boot backend
import { PlusCircle, Search, Edit, Trash2, XCircle, FileText, Banknote } from 'lucide-react';

// --- Utility Functions ---

// Formats a number as currency
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(amount);
};

// Hypothetical base URL for your Spring Boot API
// In a real application, this would be configured based on your deployment environment
const API_BASE_URL = 'http://localhost:8080/api'; // Assuming your Spring Boot API runs on port 8080

// --- PayrollFormModal Component ---
const PayrollFormModal = ({ isOpen, onClose, entryData, onSave }) => {
    const [employeeName, setEmployeeName] = useState('');
    const [baseSalary, setBaseSalary] = useState('');
    const [bonuses, setBonuses] = useState('');
    const [deductions, setDeductions] = useState('');
    const [netPay, setNetPay] = useState(0);

    // Populate form fields when entryData changes (for editing)
    useEffect(() => {
        if (entryData) {
            setEmployeeName(entryData.employeeName || '');
            setBaseSalary(entryData.baseSalary || '');
            setBonuses(entryData.bonuses || '');
            setDeductions(entryData.deductions || '');
        } else {
            // Reset for new entry
            setEmployeeName('');
            setBaseSalary('');
            setBonuses('');
            setDeductions('');
        }
    }, [entryData]);

    // Calculate Net Pay whenever salary components change
    useEffect(() => {
        const base = parseFloat(baseSalary) || 0;
        const bon = parseFloat(bonuses) || 0;
        const ded = parseFloat(deductions) || 0;
        setNetPay(base + bon - ded);
    }, [baseSalary, bonuses, deductions]);

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        const newEntry = {
            id: entryData ? entryData.id : null, // Preserve ID for updates
            employeeName,
            baseSalary: parseFloat(baseSalary),
            bonuses: parseFloat(bonuses),
            deductions: parseFloat(deductions),
            netPay: netPay,
            // Timestamp is typically handled by the backend for consistency
        };
        onSave(newEntry);
        onClose(); // Close modal after saving
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50 font-inter">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md transform transition-all scale-100 opacity-100 md:scale-95 md:opacity-90">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">{entryData ? 'Edit Payroll Entry' : 'Add New Payroll Entry'}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <XCircle size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="employeeName" className="block text-sm font-medium text-gray-700 mb-1">Employee Name</label>
                        <input
                            type="text"
                            id="employeeName"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            value={employeeName}
                            onChange={(e) => setEmployeeName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="baseSalary" className="block text-sm font-medium text-gray-700 mb-1">Base Salary</label>
                        <input
                            type="number"
                            id="baseSalary"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            value={baseSalary}
                            onChange={(e) => setBaseSalary(e.target.value)}
                            step="0.01"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="bonuses" className="block text-sm font-medium text-gray-700 mb-1">Bonuses</label>
                        <input
                            type="number"
                            id="bonuses"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            value={bonuses}
                            onChange={(e) => setBonuses(e.target.value)}
                            step="0.01"
                        />
                    </div>
                    <div>
                        <label htmlFor="deductions" className="block text-sm font-medium text-gray-700 mb-1">Deductions</label>
                        <input
                            type="number"
                            id="deductions"
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                            value={deductions}
                            onChange={(e) => setDeductions(e.target.value)}
                            step="0.01"
                        />
                    </div>
                    <div className="mt-4 p-3 bg-indigo-50 rounded-md">
                        <p className="text-lg font-semibold text-indigo-700">Net Pay: <span className="font-bold">{formatCurrency(netPay)}</span></p>
                    </div>
                    <div className="flex justify-end space-x-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition duration-150 ease-in-out"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-5 py-2 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- PayslipModal Component ---
const PayslipModal = ({ isOpen, onClose, entryData }) => {
    if (!isOpen || !entryData) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50 font-inter">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md transform transition-all scale-100 opacity-100 md:scale-95 md:opacity-90">
                <div className="flex justify-between items-center mb-4 border-b pb-3">
                    <h2 className="text-2xl font-bold text-gray-800">Payslip for {entryData.employeeName}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <XCircle size={24} />
                    </button>
                </div>
                <div className="space-y-3 text-gray-700">
                    <p className="flex justify-between">
                        <span className="font-medium">Employee Name:</span>
                        <span className="font-semibold">{entryData.employeeName}</span>
                    </p>
                    <p className="flex justify-between">
                        <span className="font-medium">Base Salary:</span>
                        <span>{formatCurrency(entryData.baseSalary)}</span>
                    </p>
                    <p className="flex justify-between">
                        <span className="font-medium">Bonuses:</span>
                        <span>{formatCurrency(entryData.bonuses)}</span>
                    </p>
                    <p className="flex justify-between">
                        <span className="font-medium">Deductions:</span>
                        <span>{formatCurrency(entryData.deductions)}</span>
                    </p>
                    <div className="border-t pt-3 mt-3">
                        <p className="flex justify-between text-lg font-bold text-indigo-700">
                            <span>Net Pay:</span>
                            <span>{formatCurrency(entryData.netPay)}</span>
                        </p>
                    </div>
                </div>
                <div className="mt-6 p-3 bg-red-50 rounded-md text-red-700 text-sm">
                    <p className="font-semibold">Note:</p>
                    <p>This is a basic payslip display for illustrative purposes. Comprehensive payslips and tax reports require a secure backend system for accurate calculations, legal compliance, and document generation.</p>
                </div>
                <div className="flex justify-end mt-6">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- InfoModal Component (for banking API explanation) ---
const InfoModal = ({ isOpen, onClose, title, message }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center p-4 z-50 font-inter">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md transform transition-all scale-100 opacity-100 md:scale-95 md:opacity-90">
                <div className="flex justify-between items-center mb-4 border-b pb-3">
                    <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <XCircle size={24} />
                    </button>
                </div>
                <div className="text-gray-700">
                    <p>{message}</p>
                </div>
                <div className="flex justify-end mt-6">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-5 py-2 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                    >
                        Got It
                    </button>
                </div>
            </div>
        </div>
    );
};


// --- App Component ---
export default function App() {
  const [payrollEntries, setPayrollEntries] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentEntry, setCurrentEntry] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [userId] = useState(() => crypto.randomUUID());

  // Payslip modal states
  const [isPayslipModalOpen, setIsPayslipModalOpen] = useState(false);
  const [payslipEntry, setPayslipEntry] = useState(null);

  // Info modal states
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [infoModalContent, setInfoModalContent] = useState({ title: '', message: '' });

  const [isLoading, setIsLoading] = useState(false);

  //  Function to fetch payroll entries
  const fetchPayrollEntries = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`http://localhost:8080/api/payrolls/all`);
      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        try {
          const errorBody = await response.json();
          errorMessage += ` - ${errorBody.message || JSON.stringify(errorBody)}`;
        } catch {}
        throw new Error(errorMessage);
      }

      const data = await response.json();
      setPayrollEntries(data);
    } catch (error) {
      console.error("Error fetching payroll entries from backend:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ✅ Call on component mount
  useEffect(() => {
    fetchPayrollEntries();
  }, [fetchPayrollEntries]);

  // ✅ Add or Update Payroll Entry
  const handleSaveEntry = async (entry) => {
    setIsLoading(true);
    try {
      let response;

      if (entry.id) {
        // Update existing entry
        response = await fetch(`http://localhost:8080/api/payrolls${entry.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(entry),
        });
        console.log("Payroll entry updated successfully!");
      } else {
        // Add new entry
        response = await fetch(`http://localhost:8080/api/payrolls/add`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(entry),
        });
        console.log("New payroll entry added successfully!");
      }

      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        try {
          const errorBody = await response.json();
          errorMessage += ` - ${errorBody.message || JSON.stringify(errorBody)}`;
        } catch {}
        throw new Error(errorMessage);
      }

      await fetchPayrollEntries(); // ✅ Reuse already defined function
    } catch (error) {
      console.error("Error saving payroll entry to backend:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Delete Payroll Entry
  const handleDeleteEntry = async (id) => {
    if (window.confirm("Are you sure you want to delete this payroll entry?")) {
      setIsLoading(true);
      try {
        const response = await fetch(`http://localhost:8080/api/payrolls/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          let errorMessage = `HTTP error! status: ${response.status}`;
          try {
            const errorBody = await response.json();
            errorMessage += ` - ${errorBody.message || JSON.stringify(errorBody)}`;
          } catch {}
          throw new Error(errorMessage);
        }

        console.log("Payroll entry deleted successfully!");
        await fetchPayrollEntries(); // Refresh list
      } catch (error) {
        console.error("Error deleting payroll entry from backend:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };


  
    // Open Modal for Add
    const handleAddClick = () => {
        setCurrentEntry(null); // Clear current entry for new addition
        setIsModalOpen(true);
    };

    // Open Modal for Edit
    const handleEditClick = (entry) => {
        setCurrentEntry(entry);
        setIsModalOpen(true);
    };

    // Open Modal for Payslip
    const handleViewPayslipClick = (entry) => {
        setPayslipEntry(entry);
        setIsPayslipModalOpen(true);
    };

    // Handle Direct Deposit (placeholder for backend functionality)
    const handleDirectDeposit = () => {
        setInfoModalContent({
            title: "Direct Deposit Functionality",
            message: "Direct salary deposits via banking APIs require a secure backend system with proper authentication, authorization, and compliance with financial regulations. This functionality cannot be directly implemented in a client-side application due to security risks and API access restrictions. It would typically involve an encrypted communication between your backend and the bank's API."
        });
        setIsInfoModalOpen(true);
    };

    // Filtered Payroll Entries
    const filteredEntries = payrollEntries.filter(entry =>
        entry.employeeName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 p-4 md:p-8 font-inter">
            <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-10">
                <h1 className="text-3xl md:text-4xl font-extrabold text-center text-indigo-800 mb-8 tracking-tight">
                    Payroll Management System
                </h1>

                {/* User ID Display */}
                {userId && (
                    <p className="text-sm text-center text-gray-600 mb-6">
                        Your (Placeholder) User ID: <span className="font-mono bg-gray-100 px-2 py-1 rounded-md text-gray-800">{userId}</span>
                    </p>
                )}


                {/* Search and Add Section */}
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 space-y-4 md:space-y-0 md:space-x-4">
                    <div className="relative w-full md:w-2/3">
                        <input
                            type="text"
                            placeholder="Search by employee name..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    </div>
                    <button
                        onClick={handleAddClick}
                        className="w-full md:w-auto flex items-center justify-center px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                    >
                        <PlusCircle size={20} className="mr-2" />
                        Add New Entry
                    </button>
                </div>

                {/* Direct Deposit Placeholder Button */}
                <div className="mb-8 text-center">
                    <button
                        onClick={handleDirectDeposit}
                        className="px-8 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-150 ease-in-out flex items-center justify-center mx-auto"
                    >
                        <Banknote size={24} className="mr-3" />
                        Initiate Direct Deposit (Backend Required)
                    </button>
                </div>

                {/* Loading Indicator */}
                {isLoading && (
                    <div className="text-center py-4 text-indigo-700 font-semibold">
                        Loading payroll entries...
                    </div>
                )}

                {/* Payroll Table */}
                {!isLoading && (
                    <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Employee Name
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Base Salary
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Bonuses
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Deductions
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Net Pay
                                    </th>
                                    <th scope="col" className="relative px-6 py-3">
                                        <span className="sr-only">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredEntries.length === 0 ? (
                                    <tr>
                                        {/* <td colSpan="6" className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                                            No payroll entries found. Please ensure your Spring Boot backend is running and accessible at {API_BASE_URL}.
                                        </td> */}
                                    </tr>
                                ) : (
                                    filteredEntries.map((entry) => (
                                    
                                        <tr key={entry.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {entry.employeeName}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {entry.baseSalary}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {entry.bonuses}
                                              
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                                {entry.deductions}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-indigo-700">
                                                {entry.netPay}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                                <button
                                                    onClick={() => handleViewPayslipClick(entry)}
                                                    className="text-blue-600 hover:text-blue-900 transition duration-150 ease-in-out p-1 rounded-full hover:bg-blue-50"
                                                    title="View Payslip"
                                                >
                                                    <FileText size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleEditClick(entry)}
                                                    className="text-indigo-600 hover:text-indigo-900 transition duration-150 ease-in-out p-1 rounded-full hover:bg-indigo-50"
                                                    title="Edit"
                                                >
                                                    <Edit size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteEntry(entry.id)}
                                                    className="text-red-600 hover:text-red-900 transition duration-150 ease-in-out p-1 rounded-full hover:bg-red-50"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Modal for Add/Edit */}
                <PayrollFormModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    entryData={currentEntry}
                    onSave={handleSaveEntry}
                />

                {/* Modal for Payslip Display */}
                <PayslipModal
                    isOpen={isPayslipModalOpen}
                    onClose={() => setIsPayslipModalOpen(false)}
                    entryData={payslipEntry}
                />

                {/* Info Modal for Banking API explanation */}
                <InfoModal
                    isOpen={isInfoModalOpen}
                    onClose={() => setIsInfoModalOpen(false)}
                    title={infoModalContent.title}
                    message={infoModalContent.message}
                />

                {/* Feature Request Notes */}
                <div className="mt-12 p-6 bg-blue-50 rounded-lg border border-blue-200 text-blue-800">
                    <h3 className="text-xl font-bold mb-3">Additional Feature Notes:</h3>
                    <ul className="list-disc list-inside space-y-2">
                        <li>
                            <strong className="font-semibold">Backend Integration:</strong>
                            <div className="text-sm text-blue-700">
                                <p>
                                    This frontend is now configured to communicate with a hypothetical Spring Boot REST API at <code className="bg-blue-100 px-1 rounded">{API_BASE_URL}</code>.
                                </p>
                                <p>
                                    You will need to implement this Spring Boot backend with endpoints like:
                                </p>
                                <ul className="list-disc list-inside ml-4 mt-1">
                                    <li><code className="bg-blue-100 px-1 rounded">GET /api/payroll/{'{userId}'}</code> to fetch all entries for a user.</li>
                                    <li><code className="bg-blue-100 px-1 rounded">POST /api/payroll/{'{userId}'}</code> to add a new entry.</li>
                                    <li><code className="bg-blue-100 px-1 rounded">PUT /api/payroll/{'{userId}'}/{'{id}'}</code> to update an existing entry.</li>
                                    <li><code className="bg-blue-100 px-1 rounded">DELETE /api/payroll/{'{userId}'}/{'{id}'}</code> to delete an entry.</li>
                                </ul>
                                <p className="mt-1">
                                    Ensure your Spring Boot application handles CORS (Cross-Origin Resource Sharing) requests from your frontend's origin.
                                </p>
                            </div>
                        </li>
                        <li>
                            <strong className="font-semibold">FR10: Automate salary calculations based on work hours and deductions.</strong>
                            <p className="text-sm text-blue-700">
                                With a Spring Boot backend, you can implement sophisticated business logic to track work hours, calculate overtime, apply complex tax rules, and manage various deductions before storing the final figures. This would replace the current manual calculation on the frontend.
                            </p>
                        </li>
                        <li>
                            <strong className="font-semibold">FR11: Generate payslips and tax reports.</strong>
                            <p className="text-sm text-blue-700">
                                A Spring Boot backend is ideal for generating professional, legally compliant payslips and comprehensive tax reports. It can perform complex calculations, integrate with external services (if needed), and generate PDF documents to be served to the frontend.
                            </p>
                        </li>
                        <li>
                            <strong className="font-semibold">FR12: Integrate with banking APIs for direct salary deposits.</strong>
                            <p className="text-sm text-blue-700">
                                This feature critically requires a secure backend like a Spring Boot application. It would handle secure connections to banking APIs, process transactions, and manage sensitive financial data, ensuring compliance and security. The frontend button remains a trigger for this backend process.
                            </p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

