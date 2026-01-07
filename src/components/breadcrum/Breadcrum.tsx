import React from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

interface BreadcrumbsComponentProps {
    breadcrumbData: string[];
}

const BreadcrumbsComponent: React.FC<BreadcrumbsComponentProps> = ({ breadcrumbData }) => {
    return (
        <Breadcrumbs aria-label="breadcrumb">
            {breadcrumbData?.map((item, index) => {
                const isLast = index === breadcrumbData?.length - 1;
                return isLast ? (
                    <Typography
                        sx={{ cursor: "pointer" }}
                        key={index}
                        fontWeight="bold"
                        color="text.primary"
                    >
                        {item}
                    </Typography>
                ) : (
                    <Link
                        key={index}
                        color="inherit"
                        underline="hover"
                        href="#"
                        onClick={(e) => e.preventDefault()}
                    >
                        {item}
                    </Link>
                );
            })}
        </Breadcrumbs>
    );
};

export default BreadcrumbsComponent;
