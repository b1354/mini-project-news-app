
import { type SystemStyleObject } from '@mui/system';
import { Box, Skeleton, type Theme } from '@mui/material';
import { useState } from 'react';
import CImagePlaceholder from './CImagePlaceholder';

interface CImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  borderRadius?: number | string;
  classNameImg?: string;
  sx?: SystemStyleObject<Theme>
}

const CImage = (props: CImageProps) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <Box
      sx={{
        position: 'relative',
        width: props.width,
        height: props.height,
        overflow: 'hidden',
        borderRadius: props.borderRadius,
        id: props.id,
      }}
      className={props.className}
    >
      {!loaded && !error && (
        <Skeleton
          variant="rectangular"
          animation="wave"
          width="100%"
          height="100%"
          sx={{
            position: 'absolute',
            inset: 0,
            ...props.sx
          }}
        />
      )}

      {!error && (
        <Box
          component="img"
          src={props.src}
          alt={props.alt}
          onLoad={() => { setLoaded(true) }}
          onError={() => { setError(true) }}
          className={props.classNameImg}
          sx={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: props.objectFit,
            opacity: loaded ? 1 : 0,
            transition: 'opacity 0.3s ease',
            ...props.sx
          }}
        />
      )}

      {error && (
        <CImagePlaceholder />
      )}
    </Box>
  );
};

export default CImage;
