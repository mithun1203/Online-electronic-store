import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { customerAPI } from '../services/api';
import Input from '../components/Input';
import Button from '../components/Button';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fname: user?.fname || '',
    lname: user?.lname || '',
    email: user?.email || '',
    phone_no: user?.phone_no || '',
    street: user?.street || '',
    city: user?.city || '',
    state: user?.state || '',
    pincode: user?.pincode || '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await customerAPI.updateProfile(user.customer_id, formData);
      updateUser(formData);
      alert('Profile updated successfully!');
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
            {!editing && (
              <Button onClick={() => setEditing(true)} variant="outline">
                Edit Profile
              </Button>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="First Name"
                name="fname"
                value={formData.fname}
                onChange={handleChange}
                disabled={!editing}
                required
              />
              <Input
                label="Last Name"
                name="lname"
                value={formData.lname}
                onChange={handleChange}
                disabled={!editing}
                required
              />
            </div>

            <Input
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              disabled={!editing}
              required
            />

            <Input
              label="Phone Number"
              name="phone_no"
              value={formData.phone_no}
              onChange={handleChange}
              disabled={!editing}
              required
            />

            <div className="border-t pt-6 mt-6">
              <h2 className="text-xl font-semibold mb-4">Address</h2>
              
              <Input
                label="Street"
                name="street"
                value={formData.street}
                onChange={handleChange}
                disabled={!editing}
                required
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="City"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  disabled={!editing}
                  required
                />
                <Input
                  label="State"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  disabled={!editing}
                  required
                />
              </div>

              <Input
                label="Pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                disabled={!editing}
                required
              />
            </div>

            {editing && (
              <div className="flex gap-4 mt-6">
                <Button type="submit" loading={loading} fullWidth>
                  Save Changes
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => {
                    setEditing(false);
                    setFormData({
                      fname: user?.fname || '',
                      lname: user?.lname || '',
                      email: user?.email || '',
                      phone_no: user?.phone_no || '',
                      street: user?.street || '',
                      city: user?.city || '',
                      state: user?.state || '',
                      pincode: user?.pincode || '',
                    });
                  }}
                  fullWidth
                >
                  Cancel
                </Button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
