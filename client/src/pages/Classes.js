import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem
} from '@mui/material';
import axios from 'axios';
import SchoolIcon from '@mui/icons-material/School';
import AddIcon from '@mui/icons-material/Add';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [myClasses, setMyClasses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [newClass, setNewClass] = useState({
    courseCode: '',
    courseName: '',
    department: '',
    semester: '',
    year: new Date().getFullYear(),
    professor: '',
    description: ''
  });

  useEffect(() => {
    fetchClasses();
    fetchMyClasses();
  }, []);

  const fetchClasses = async () => {
    try {
      const response = await axios.get('/api/classes');
      setClasses(response.data);
    } catch (error) {
      console.error('Error fetching classes:', error);
    }
  };

  const fetchMyClasses = async () => {
    try {
      const response = await axios.get('/api/auth/me');
      setMyClasses(response.data.classes || []);
    } catch (error) {
      console.error('Error fetching my classes:', error);
    }
  };

  const handleAddClass = async (classId) => {
    try {
      await axios.post('/api/users/classes', { classId });
      fetchMyClasses();
      alert('Class added successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error adding class');
    }
  };

  const handleRemoveClass = async (classId) => {
    try {
      await axios.delete(`/api/users/classes/${classId}`);
      fetchMyClasses();
      alert('Class removed successfully!');
    } catch (error) {
      alert('Error removing class');
    }
  };

  const handleCreateClass = async () => {
    try {
      await axios.post('/api/classes', newClass);
      setOpenDialog(false);
      fetchClasses();
      setNewClass({
        courseCode: '',
        courseName: '',
        department: '',
        semester: '',
        year: new Date().getFullYear(),
        professor: '',
        description: ''
      });
      alert('Class created successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating class');
    }
  };

  const filteredClasses = classes.filter(cls =>
    cls.courseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.courseName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isEnrolled = (classId) => {
    return myClasses.some(cls => cls._id === classId);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          <SchoolIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          Classes
        </Typography>
        
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              label="Search classes"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by course code or name..."
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpenDialog(true)}
            >
              Create New Class
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
        My Classes ({myClasses.length})
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {myClasses.map((cls) => (
          <Grid item xs={12} md={6} lg={4} key={cls._id}>
            <Card sx={{ bgcolor: '#e3f2fd' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {cls.courseCode}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {cls.courseName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {cls.department} • {cls.semester} {cls.year}
                </Typography>
                {cls.professor && (
                  <Typography variant="body2" color="text.secondary">
                    Prof. {cls.professor}
                  </Typography>
                )}
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Students: {cls.enrolledStudents?.length || 0}
                </Typography>
                <Button
                  fullWidth
                  variant="outlined"
                  color="error"
                  sx={{ mt: 2 }}
                  onClick={() => handleRemoveClass(cls._id)}
                >
                  Drop Class
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
        Available Classes
      </Typography>
      <Grid container spacing={3}>
        {filteredClasses.map((cls) => (
          <Grid item xs={12} md={6} lg={4} key={cls._id}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {cls.courseCode}
                </Typography>
                <Typography variant="body1" gutterBottom>
                  {cls.courseName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {cls.department} • {cls.semester} {cls.year}
                </Typography>
                {cls.professor && (
                  <Typography variant="body2" color="text.secondary">
                    Prof. {cls.professor}
                  </Typography>
                )}
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Students: {cls.enrolledStudents?.length || 0}
                </Typography>
                {cls.description && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {cls.description}
                  </Typography>
                )}
                <Button
                  fullWidth
                  variant="contained"
                  sx={{ mt: 2 }}
                  onClick={() => handleAddClass(cls._id)}
                  disabled={isEnrolled(cls._id)}
                >
                  {isEnrolled(cls._id) ? 'Enrolled' : 'Add Class'}
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Class</DialogTitle>
        <DialogContent>
          <TextField
            margin="normal"
            fullWidth
            label="Course Code"
            value={newClass.courseCode}
            onChange={(e) => setNewClass({...newClass, courseCode: e.target.value})}
            required
          />
          <TextField
            margin="normal"
            fullWidth
            label="Course Name"
            value={newClass.courseName}
            onChange={(e) => setNewClass({...newClass, courseName: e.target.value})}
            required
          />
          <TextField
            margin="normal"
            fullWidth
            label="Department"
            value={newClass.department}
            onChange={(e) => setNewClass({...newClass, department: e.target.value})}
          />
          <TextField
            margin="normal"
            select
            fullWidth
            label="Semester"
            value={newClass.semester}
            onChange={(e) => setNewClass({...newClass, semester: e.target.value})}
            required
          >
            <MenuItem value="Fall">Fall</MenuItem>
            <MenuItem value="Spring">Spring</MenuItem>
            <MenuItem value="Summer">Summer</MenuItem>
            <MenuItem value="Winter">Winter</MenuItem>
          </TextField>
          <TextField
            margin="normal"
            fullWidth
            type="number"
            label="Year"
            value={newClass.year}
            onChange={(e) => setNewClass({...newClass, year: parseInt(e.target.value)})}
            required
          />
          <TextField
            margin="normal"
            fullWidth
            label="Professor"
            value={newClass.professor}
            onChange={(e) => setNewClass({...newClass, professor: e.target.value})}
          />
          <TextField
            margin="normal"
            fullWidth
            multiline
            rows={3}
            label="Description"
            value={newClass.description}
            onChange={(e) => setNewClass({...newClass, description: e.target.value})}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateClass} variant="contained">Create</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Classes;
