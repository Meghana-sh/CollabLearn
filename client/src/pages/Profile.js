import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Avatar,
  MenuItem,
  IconButton,
  Alert,
  Divider,
  Grid,
  Card,
  CardContent,
  Chip
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import EmailIcon from '@mui/icons-material/Email';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    major: user?.major || '',
    year: user?.year || '',
    bio: user?.bio || ''
  });
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('success');
  const [loading, setLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(user?.profilePicture || '');
  const [imagePreview, setImagePreview] = useState('');

  const years = ['Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setMessage('Image size should be less than 5MB');
        setMessageType('error');
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        setMessage('Please select an image file');
        setMessageType('error');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const updateData = {
        ...formData,
        profilePicture: profileImage || imagePreview
      };
      const response = await axios.put('/api/users/profile', updateData);
      updateUser(response.data);
      setMessage('Profile updated successfully!');
      setMessageType('success');
      setImagePreview('');
    } catch (error) {
      setMessage('Error updating profile');
      setMessageType('error');
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        {/* Profile Overview Card */}
        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ position: 'sticky', top: 80 }}>
            <CardContent>
              <Box display="flex" flexDirection="column" alignItems="center" py={3}>
                <Box position="relative" mb={3}>
                  <Avatar
                    src={imagePreview || profileImage || user?.profilePicture}
                    sx={{ 
                      width: 160, 
                      height: 160, 
                      fontSize: 64,
                      border: '4px solid',
                      borderColor: 'primary.main',
                      boxShadow: 3
                    }}
                  >
                    {!imagePreview && !profileImage && user?.name?.charAt(0).toUpperCase()}
                  </Avatar>
                  <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="profile-image-upload"
                    type="file"
                    onChange={handleImageChange}
                  />
                  <label htmlFor="profile-image-upload">
                    <IconButton
                      component="span"
                      sx={{
                        position: 'absolute',
                        bottom: 0,
                        right: 0,
                        bgcolor: 'primary.main',
                        color: 'white',
                        '&:hover': {
                          bgcolor: 'primary.dark',
                        },
                        boxShadow: 2
                      }}
                    >
                      <PhotoCameraIcon />
                    </IconButton>
                  </label>
                </Box>

                <Typography variant="h5" gutterBottom fontWeight="bold" textAlign="center">
                  {user?.name}
                </Typography>

                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <EmailIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {user?.email}
                  </Typography>
                </Box>

                {user?.major && (
                  <Chip
                    icon={<SchoolIcon />}
                    label={user.major}
                    color="primary"
                    variant="outlined"
                    sx={{ mt: 2, mb: 1 }}
                  />
                )}

                {user?.year && (
                  <Chip
                    icon={<PersonIcon />}
                    label={user.year}
                    color="secondary"
                    variant="outlined"
                    sx={{ mb: 2 }}
                  />
                )}

                <Divider sx={{ width: '100%', my: 2 }} />

                <Box width="100%" px={2}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Classes Enrolled
                  </Typography>
                  <Typography variant="h4" color="primary.main" fontWeight="bold">
                    {user?.classes?.length || 0}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Edit Profile Form */}
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom fontWeight="bold" color="primary.main">
              Edit Profile
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Update your personal information and preferences
            </Typography>

            <Divider sx={{ mb: 4 }} />

            {message && (
              <Alert severity={messageType} sx={{ mb: 3 }} onClose={() => setMessage('')}>
                {message}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    variant="outlined"
                    InputProps={{
                      startAdornment: <PersonIcon sx={{ mr: 1, color: 'action.active' }} />
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Major"
                    name="major"
                    value={formData.major}
                    onChange={handleChange}
                    variant="outlined"
                    placeholder="e.g., Computer Science"
                    InputProps={{
                      startAdornment: <SchoolIcon sx={{ mr: 1, color: 'action.active' }} />
                    }}
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    select
                    fullWidth
                    label="Year"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    variant="outlined"
                  >
                    {years.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Bio"
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    multiline
                    rows={5}
                    variant="outlined"
                    placeholder="Tell others about yourself, your interests, study habits, and what you're looking for in a study buddy..."
                    helperText={`${formData.bio.length}/500 characters`}
                    inputProps={{ maxLength: 500 }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Box sx={{ 
                    p: 2, 
                    bgcolor: 'info.light', 
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'info.main'
                  }}>
                    <Typography variant="body2" color="info.dark" gutterBottom>
                      💡 <strong>Profile Tips:</strong>
                    </Typography>
                    <Typography variant="caption" color="info.dark" component="div">
                      • Upload a clear profile photo to help others recognize you<br />
                      • Include your study interests and availability in your bio<br />
                      • Keep your major and year updated for better matches
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    disabled={loading}
                    sx={{ 
                      py: 1.5,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      boxShadow: 3,
                      '&:hover': {
                        boxShadow: 6
                      }
                    }}
                  >
                    {loading ? 'Updating Profile...' : 'Update Profile'}
                  </Button>
                </Grid>
              </Grid>
            </form>

            <Divider sx={{ my: 4 }} />

            <Box>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Quick Stats
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid item xs={6} sm={4}>
                  <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="primary.main" fontWeight="bold">
                      {user?.classes?.length || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Classes
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} sm={4}>
                  <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="secondary.main" fontWeight="bold">
                      {user?.connections?.filter(c => c.status === 'accepted').length || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Connections
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} sm={4}>
                  <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="h4" color="success.main" fontWeight="bold">
                      {user?.isVerified ? '✓' : '○'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Verified
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Profile;
