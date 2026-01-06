import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import HOT_IMAGE from './assets/HOT_IMAGE.jpg';
import COLD_IMAGE from './assets/COLD_IMAGE.jpg';
import RAINY_IMAGE from './assets/RAINY_IMAGE.jpg';
import CLEAR_IMAGE from './assets/CLEAR_IMAGE.jpg';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import BedtimeIcon from '@mui/icons-material/Bedtime';
import ThermostatIcon from '@mui/icons-material/Thermostat';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import CompressIcon from '@mui/icons-material/Compress';
import AirIcon from '@mui/icons-material/Air';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import NightsStayIcon from '@mui/icons-material/NightsStay';

const InfoBox = ({ info }) => {

    return (
        <>
            <div className="info-box">
                <h2 className="info-heading">Weather Information</h2>
                <div className="actual-info">
                    <Card sx={{ width: '100%', maxWidth: 480 }}>
                        <CardMedia
                            sx={{ 
                                height: 200,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                objectFit: 'cover'
                            }}
                            image={info.humidity > 70 ?
                                RAINY_IMAGE : info.temp > 45 ?
                                    HOT_IMAGE : info.temp < 25 ?
                                        COLD_IMAGE : CLEAR_IMAGE}
                            title="Weather Image"
                        />
                        <CardContent sx={{ padding: '24px' }}>
                            <Typography gutterBottom variant="h5" component="div" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, fontWeight: 500, marginBottom: 2 }}>
                                {info.name}, {info.country}
                                {info.humidity > 70 ?
                                    <ThunderstormIcon color="primary" /> : info.temp > 45 ?
                                        <WhatshotIcon sx={{ color: '#ff6b6b' }} /> : info.temp < 25 ?
                                            <AcUnitIcon sx={{ color: '#4ecdc4' }} /> : <BedtimeIcon sx={{ color: '#ffd93d' }} />}
                            </Typography>
                            
                            <Typography variant="body1" sx={{ textAlign: 'center', marginBottom: 2, fontSize: '1rem', color: 'text.secondary', textTransform: 'capitalize' }}>
                                {info.weatherMood}
                            </Typography>

                            <Divider sx={{ marginBottom: 2 }} />

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <ThermostatIcon fontSize="small" sx={{ color: '#666' }} />
                                        <Typography variant="body2" color="text.secondary">Temperature</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{info.temp}°C</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <ThermostatIcon fontSize="small" sx={{ color: '#2196f3' }} />
                                        <Typography variant="body2" color="text.secondary">Feels Like</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{info.feelsLike}°C</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>↓ Min</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{info.tempMin}°C</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>↑ Max</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{info.tempMax}°C</Typography>
                                </Box>

                                <Divider sx={{ my: 0.5 }} />

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <WaterDropIcon fontSize="small" sx={{ color: '#4ecdc4' }} />
                                        <Typography variant="body2" color="text.secondary">Humidity</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{info.humidity}%</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <CompressIcon fontSize="small" sx={{ color: '#666' }} />
                                        <Typography variant="body2" color="text.secondary">Pressure</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{info.pressure} hPa</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <AirIcon fontSize="small" sx={{ color: '#95a5a6' }} />
                                        <Typography variant="body2" color="text.secondary">Wind Speed</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{info.speed} m/s</Typography>
                                </Box>

                                <Divider sx={{ my: 0.5 }} />

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <WbSunnyIcon fontSize="small" sx={{ color: '#ffd93d' }} />
                                        <Typography variant="body2" color="text.secondary">Sunrise</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{new Date(info.sunrise * 1000).toLocaleTimeString()}</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <NightsStayIcon fontSize="small" sx={{ color: '#6c5ce7' }} />
                                        <Typography variant="body2" color="text.secondary">Sunset</Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>{new Date(info.sunset * 1000).toLocaleTimeString()}</Typography>
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

export default InfoBox;