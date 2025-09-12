import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Role } from '../types';
import Button from '../components/Button';
import { GoogleIcon, UserIcon } from '../components/icons';

const RoleSelectionModal: React.FC<{ onSelect: (role: Role) => void; onClose: () => void }> = ({ onSelect, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-xl max-w-sm w-full">
                <h3 className="text-xl font-bold text-center mb-6">Choose Your Role</h3>
                <div className="space-y-4">
                    <Button onClick={() => onSelect(Role.Client)} className="w-full justify-center" size="lg">
                        I am a Client
                    </Button>
                    <Button onClick={() => onSelect(Role.Advocate)} className="w-full justify-center" variant="secondary" size="lg">
                        I am an Advocate
                    </Button>
                    <Button onClick={() => onSelect(Role.Admin)} className="w-full justify-center" variant="secondary" size="lg">
                        I am an Admin
                    </Button>
                </div>
                 <button onClick={onClose} className="w-full text-center mt-6 text-sm text-gray-500 hover:underline">
                    Cancel
                </button>
            </div>
        </div>
    );
};


const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  const handleLogin = (role: Role) => {
    login(role);
    setShowRoleSelector(false);
    navigate(`/${role.toLowerCase()}/dashboard`);
  };

  return (
    <>
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Welcome to AdvocateConnect
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Your trusted platform for legal expertise.
            </p>
          </div>
          <div className="mt-8">
            <Button
                onClick={() => setShowRoleSelector(true)}
                className="w-full justify-center text-gray-700 bg-white border border-gray-300 hover:bg-gray-50"
                size="lg"
                leftIcon={<GoogleIcon />}
            >
              Sign in with Google
            </Button>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
      {showRoleSelector && (
          <RoleSelectionModal 
              onSelect={handleLogin} 
              onClose={() => setShowRoleSelector(false)} 
          />
      )}
    </>
  );
};

export default LoginPage;