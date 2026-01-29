import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Avatar,
  Box
} from '@mui/material';
import axios from 'axios';
import SearchIcon from '@mui/icons-material/Search';

const Search = () => {
  const [searchParams, setSearchParams] = useState({
    name: '',
    major: '',
    year: ''
  });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setSearchParams({
      ...searchParams,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      Object.keys(searchParams).forEach(key => {
        if (searchParams[key]) {
          params.append(key, searchParams[key]);
        }
      });

      const response = await axios.get(`/api/users/search?${params.toString()}`);
      setResults(response.data);
    } catch (error) {
      console.error('Error searching:', error);
    }
    setLoading(false);
  };

  const sendConnectionRequest = async (userId) => {
    try {
      await axios.post('/api/connections/request', {
        recipientId: userId,
        message: 'Hi! I would like to connect with you as a study buddy.'
      });
      alert('Connection request sent!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error sending request');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          <SearchIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
          Search for Study Buddies
        </Typography>
        
        <Grid container spacing={2} sx={{ mt: 2 }}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={searchParams.name}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Major"
              name="major"
              value={searchParams.major}
              onChange={handleChange}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Year"
              name="year"
              value={searchParams.year}
              onChange={handleChange}
            />
          </Grid>
        </Grid>

        <Button
          variant="contained"
          onClick={handleSearch}
          sx={{ mt: 3 }}
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search'}
        </Button>
      </Paper>

      <Grid container spacing={3}>
        {results.map((user) => (
          <Grid item xs={12} md={6} lg={4} key={user._id}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <Avatar sx={{ width: 56, height: 56, mr: 2 }}>
                    {user.name.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography variant="h6">{user.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {user.major} - {user.year}
                    </Typography>
                  </Box>
                </Box>
                
                {user.bio && (
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {user.bio}
                  </Typography>
                )}

                <Typography variant="body2" color="text.secondary">
                  Classes: {user.classes?.length || 0}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  variant="contained"
                  onClick={() => sendConnectionRequest(user._id)}
                >
                  Connect
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {results.length === 0 && !loading && (
        <Box textAlign="center" mt={4}>
          <Typography variant="body1" color="text.secondary">
            No results found. Try searching with different criteria.
          </Typography>
        </Box>
      )}
    </Container>
  );
};

export default Search;
