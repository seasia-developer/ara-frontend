
import React from 'react';
import { Breadcrumbs, Link, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface BreadCrumbItem {
  title: string;
  link: string;
}

interface BreadCrumbProps {
  breadcrumbData: BreadCrumbItem[];
  onClickBreadcrumb?: (item: BreadCrumbItem) => void;
}

const BreadCrumb: React.FC<BreadCrumbProps> = ({ breadcrumbData, onClickBreadcrumb }) => {
  const navigate = useNavigate();

  return (
    <Breadcrumbs separator="›" aria-label="breadcrumb">
      {breadcrumbData?.map((item, index) => {
        const isLast = index === breadcrumbData?.length - 1;

        if (isLast) {
          return (
            <Typography
              key={`${index}-${item.title}`}
              color="text.primary"
              sx={{
                // fontFamily: 'Graphik',
                fontWeight: 600,
                color:'#212121'
              }}
            >
              {item.title}
            </Typography>
          );
        }

        return (
          <Link
            key={`${index}-${item.title}`}
            underline="hover"
            color="inherit"
            onClick={() => {
              if (onClickBreadcrumb) onClickBreadcrumb(item);
              navigate(item.link);
            }}
            sx={{ cursor: 'pointer' }}
          >
            {item.title}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

export default BreadCrumb;