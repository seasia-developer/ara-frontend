import React from "react";
import { Box, Button } from "@mui/material";
import InfoCardWrapper from "../cards/WrapperCard";
import { LinkIcon } from "../../assets/Sidebar/SidebarIcon";

interface VerificationReferencesProps {
    links: any;
}

const VerificationReferences: React.FC<VerificationReferencesProps> = ({ links }) => {
    return (
        <Box sx={{ width: "100%", mt: 4 }}>
            <InfoCardWrapper
                title="Verification References"
                subtitle=""
                titleProps={{
                    sx: {
                        color: "#212121", // corrected double hash
                        fontSize: "16px",
                        fontWeight: "600",
                    },
                }}
                subtitleProps={{
                    sx: {
                        color: "#666666",
                        fontSize: "14px",
                        fontWeight: "400",
                    },
                }}
                cardSx={{
                    borderRadius: "12px 20px",
                    padding: "20px",
                    width: "100%",
                    height: "100%",
                    boxShadow: "none",
                    border: "1px solid #E4E7EC",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 2,
                        justifyContent: "flex-start",
                        marginTop: '16px'
                        // padding: 2,
                    }}
                >
                    {Array.isArray(links) && links?.map((label: any, index: any) => (
                        <Button
                            key={index}
                            variant="outlined"
                            endIcon={<LinkIcon />}
                            onClick={() => window.open(label.link, "_blank")}
                            sx={{
                                borderRadius: "12px",
                                textTransform: "none",
                                fontWeight: 500,
                                fontSize: "14px",
                                color: "#666666",
                                borderColor: "#D0D5DD",
                                whiteSpace: "nowrap",
                                px: 2.5,
                                py: 1.5,
                                minWidth: "fit-content",
                            }}
                        >
                            {label.name}
                        </Button>
                    ))}


                </Box>
            </InfoCardWrapper>
        </Box>
    );
};

export default VerificationReferences;
