import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Select from 'react-select';
import { heroSectionStyles } from '../styles/styles';
import countriesCitiesData from '../../../../data/countries-cities.json';

interface FormData {
  firstName: string;
  lastName: string;
  company: string;
  jobTitle: string;
  email: string;
  country: string;
  city: string;
}

interface CountryOption {
  value: string;
  label: string;
}

interface CityOption {
  value: string;
  label: string;
}

interface CountryData {
  label: string;
  cities: string[];
}

const BookDemoForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    company: '',
    jobTitle: '',
    email: '',
    country: '',
    city: '',
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submittedUserData, setSubmittedUserData] = useState<{
    firstName: string;
    lastName: string;
    email: string;
  } | null>(null);
  const [availableCities, setAvailableCities] = useState<CityOption[]>([]);

  // Generar lista de países desde el JSON
  const countries: CountryOption[] = Object.entries(countriesCitiesData).map(
    ([code, data]) => ({
      value: code,
      label: (data as CountryData).label,
    })
  );

  // Actualizar ciudades cuando cambie el país
  useEffect(() => {
    if (
      formData.country &&
      countriesCitiesData[formData.country as keyof typeof countriesCitiesData]
    ) {
      const countryData = countriesCitiesData[
        formData.country as keyof typeof countriesCitiesData
      ] as CountryData;
      const cities: CityOption[] = countryData.cities.map(city => ({
        value: city,
        label: city,
      }));
      setAvailableCities(cities);

      // Limpiar ciudad seleccionada si no está disponible en el nuevo país
      if (formData.city && !countryData.cities.includes(formData.city)) {
        setFormData(prev => ({ ...prev, city: '' }));
      }
    } else {
      setAvailableCities([]);
      setFormData(prev => ({ ...prev, city: '' }));
    }
  }, [formData.country]);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Please enter your first name';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Please enter your last name';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'Please enter your company name';
    }

    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = 'Please enter your job title';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.country) {
      newErrors.country = 'Please select your country';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'Please select your city';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validar formulario y mostrar errores si hay campos faltantes
    if (!validateForm()) {
      // Hacer scroll al primer campo con error
      const firstErrorField = document.querySelector('.Mui-error');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Simular envío del formulario
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Aquí iría la lógica real de envío
      console.log('Form data:', formData);

      // Simular evento de Google Analytics
      if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', 'demo_request', {
          event_category: 'engagement',
          event_label: 'book_demo_form',
        });
      }

      setSubmitStatus('success');
      setSubmittedUserData({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
      });
      setShowSuccessModal(true);
      setFormData({
        firstName: '',
        lastName: '',
        company: '',
        jobTitle: '',
        email: '',
        country: '',
        city: '',
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Función para validar un campo específico en tiempo real
  const validateField = (field: keyof FormData, value: string) => {
    const newErrors = { ...errors };

    switch (field) {
      case 'firstName':
        if (!value.trim()) {
          newErrors.firstName = 'Please enter your first name';
        } else {
          delete newErrors.firstName;
        }
        break;
      case 'lastName':
        if (!value.trim()) {
          newErrors.lastName = 'Please enter your last name';
        } else {
          delete newErrors.lastName;
        }
        break;
      case 'company':
        if (!value.trim()) {
          newErrors.company = 'Please enter your company name';
        } else {
          delete newErrors.company;
        }
        break;
      case 'jobTitle':
        if (!value.trim()) {
          newErrors.jobTitle = 'Please enter your job title';
        } else {
          delete newErrors.jobTitle;
        }
        break;
      case 'email':
        if (!value.trim()) {
          newErrors.email = 'Please enter your email address';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          newErrors.email = 'Please enter a valid email address';
        } else {
          delete newErrors.email;
        }
        break;
      case 'country':
        if (!value) {
          newErrors.country = 'Please select your country';
        } else {
          delete newErrors.country;
        }
        break;
      case 'city':
        if (!value.trim()) {
          newErrors.city = 'Please select your city';
        } else {
          delete newErrors.city;
        }
        break;
    }

    setErrors(newErrors);
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    setSubmitStatus('idle');
    setSubmittedUserData(null);
  };

  return (
    <Paper
      elevation={8}
      sx={{
        ...heroSectionStyles.previewPaper,
        minHeight: '600px',
        maxWidth: '400px',
        width: '100%',
        padding: 3,
      }}
      data-form="book-demo"
    >
      {submitStatus === 'error' && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Something went wrong. Please try again.
        </Alert>
      )}

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}
      >
        <TextField
          fullWidth
          label="First Name"
          value={formData.firstName}
          onChange={e => handleInputChange('firstName', e.target.value)}
          error={!!errors.firstName}
          helperText={errors.firstName}
          size="medium"
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#ffffff',
              },
              '&:hover fieldset': {
                borderColor: '#ffffff',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#faa61a',
              },
            },
            '& .MuiInputLabel-root': {
              color: '#ffffff',
              '&.Mui-focused': {
                color: '#faa61a',
              },
            },
            '& .MuiInputBase-input': {
              color: '#ffffff',
            },
          }}
        />

        <TextField
          fullWidth
          label="Last Name"
          value={formData.lastName}
          onChange={e => handleInputChange('lastName', e.target.value)}
          error={!!errors.lastName}
          helperText={errors.lastName}
          size="medium"
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#ffffff',
              },
              '&:hover fieldset': {
                borderColor: '#ffffff',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#faa61a',
              },
            },
            '& .MuiInputLabel-root': {
              color: '#ffffff',
              '&.Mui-focused': {
                color: '#faa61a',
              },
            },
            '& .MuiInputBase-input': {
              color: '#ffffff',
            },
          }}
        />

        <TextField
          fullWidth
          label="Company Name"
          value={formData.company}
          onChange={e => handleInputChange('company', e.target.value)}
          error={!!errors.company}
          helperText={errors.company}
          size="medium"
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#ffffff',
              },
              '&:hover fieldset': {
                borderColor: '#ffffff',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#faa61a',
              },
            },
            '& .MuiInputLabel-root': {
              color: '#ffffff',
              '&.Mui-focused': {
                color: '#faa61a',
              },
            },
            '& .MuiInputBase-input': {
              color: '#ffffff',
            },
          }}
        />

        <TextField
          fullWidth
          label="Job Title"
          value={formData.jobTitle}
          onChange={e => handleInputChange('jobTitle', e.target.value)}
          error={!!errors.jobTitle}
          helperText={errors.jobTitle}
          size="medium"
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#ffffff',
              },
              '&:hover fieldset': {
                borderColor: '#ffffff',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#faa61a',
              },
            },
            '& .MuiInputLabel-root': {
              color: '#ffffff',
              '&.Mui-focused': {
                color: '#faa61a',
              },
            },
            '& .MuiInputBase-input': {
              color: '#ffffff',
            },
          }}
        />

        <TextField
          fullWidth
          label="Email Address"
          type="email"
          value={formData.email}
          onChange={e => handleInputChange('email', e.target.value)}
          error={!!errors.email}
          helperText={errors.email}
          size="medium"
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': {
                borderColor: '#ffffff',
              },
              '&:hover fieldset': {
                borderColor: '#ffffff',
              },
              '&.Mui-focused fieldset': {
                borderColor: '#faa61a',
              },
            },
            '& .MuiInputLabel-root': {
              color: '#ffffff',
              '&.Mui-focused': {
                color: '#faa61a',
              },
            },
            '& .MuiInputBase-input': {
              color: '#ffffff',
            },
          }}
        />

        <Box>
          <Select
            placeholder="Select Country"
            options={countries}
            value={countries.find(option => option.value === formData.country)}
            onChange={option =>
              handleInputChange('country', option?.value || '')
            }
            styles={{
              control: provided => ({
                ...provided,
                minHeight: '56px',
                backgroundColor: 'transparent',
                border: errors.country
                  ? '1px solid #d32f2f'
                  : '1px solid #ffffff',
                '&:hover': {
                  border: '1px solid #ffffff',
                },
                boxShadow: 'none',
                textAlign: 'left',
              }),
              placeholder: provided => ({
                ...provided,
                color: '#ffffff',
                textAlign: 'left',
                marginLeft: 0,
              }),
              singleValue: provided => ({
                ...provided,
                color: '#ffffff',
                textAlign: 'left',
                marginLeft: 0,
              }),
              input: provided => ({
                ...provided,
                color: '#ffffff',
              }),
              menu: provided => ({
                ...provided,
                backgroundColor: 'rgba(0, 49, 69, 0.95)',
                border: '1px solid #ffffff',
              }),
              menuList: provided => ({
                ...provided,
                maxHeight: '150px',
                overflowY: 'auto',
              }),
              option: provided => ({
                ...provided,
                backgroundColor: 'transparent',
                color: '#ffffff',
                '&:hover': {
                  backgroundColor: 'rgba(250, 166, 26, 0.2)',
                },
              }),
            }}
          />
          {errors.country && (
            <Typography
              variant="caption"
              color="error"
              sx={{ mt: 0.5, display: 'block' }}
            >
              {errors.country}
            </Typography>
          )}
        </Box>

        <Box>
          <Select
            placeholder="Select City"
            options={availableCities}
            value={availableCities.find(
              option => option.value === formData.city
            )}
            onChange={option => handleInputChange('city', option?.value || '')}
            isDisabled={!formData.country || availableCities.length === 0}
            styles={{
              control: provided => ({
                ...provided,
                minHeight: '56px',
                backgroundColor: 'transparent',
                border: errors.city ? '1px solid #d32f2f' : '1px solid #ffffff',
                '&:hover': {
                  border: '1px solid #ffffff',
                },
                boxShadow: 'none',
                opacity:
                  !formData.country || availableCities.length === 0 ? 0.5 : 1,
                textAlign: 'left',
              }),
              placeholder: provided => ({
                ...provided,
                color: '#ffffff',
                textAlign: 'left',
                marginLeft: 0,
              }),
              singleValue: provided => ({
                ...provided,
                color: '#ffffff',
                textAlign: 'left',
                marginLeft: 0,
              }),
              input: provided => ({
                ...provided,
                color: '#ffffff',
              }),
              menu: provided => ({
                ...provided,
                backgroundColor: 'rgba(0, 49, 69, 0.95)',
                border: '1px solid #ffffff',
              }),
              menuList: provided => ({
                ...provided,
                maxHeight: '150px',
                overflowY: 'auto',
              }),
              option: provided => ({
                ...provided,
                backgroundColor: 'transparent',
                color: '#ffffff',
                '&:hover': {
                  backgroundColor: 'rgba(250, 166, 26, 0.2)',
                },
              }),
            }}
          />
          {errors.city && (
            <Typography
              variant="caption"
              color="error"
              sx={{ mt: 0.5, display: 'block' }}
            >
              {errors.city}
            </Typography>
          )}
        </Box>

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={isSubmitting}
          sx={{
            mt: 3,
            py: 1.5,
            backgroundColor: '#faa61a',
            color: '#333333',
            fontSize: '1.1rem',
            fontWeight: 600,
            '&:hover': {
              backgroundColor: '#e69500',
            },
            '&:disabled': {
              backgroundColor: '#ccc',
            },
          }}
        >
          {isSubmitting ? (
            <CircularProgress size={10} sx={{ color: '#333333' }} />
          ) : (
            'Book My Demo'
          )}
        </Button>
      </Box>

      {/* Modal de Confirmación */}
      <Dialog
        open={showSuccessModal}
        onClose={handleCloseModal}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            backgroundColor: '#003145',
            color: '#ffffff',
          },
        }}
      >
        <DialogContent sx={{ textAlign: 'center', py: 4 }}>
          <CheckCircleIcon
            sx={{
              fontSize: 80,
              color: '#faa61a',
              mb: 2,
            }}
          />
          <Typography
            variant="h4"
            component="h2"
            gutterBottom
            sx={{ color: '#ffffff', fontWeight: 600 }}
          >
            Thank You!
          </Typography>
          <Typography variant="h6" sx={{ color: '#ffffff', mb: 2 }}>
            {submittedUserData?.firstName} {submittedUserData?.lastName}
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: '#cccccc', lineHeight: 1.6 }}
          >
            We'll contact you soon via your email{' '}
            <strong style={{ color: '#faa61a' }}>
              {submittedUserData?.email}
            </strong>{' '}
            to coordinate your personalized demo.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button
            onClick={handleCloseModal}
            variant="contained"
            sx={{
              backgroundColor: '#faa61a',
              color: '#333333',
              px: 4,
              py: 1.5,
              fontSize: '1.1rem',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: '#e69500',
              },
            }}
          >
            Got it
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default BookDemoForm;
