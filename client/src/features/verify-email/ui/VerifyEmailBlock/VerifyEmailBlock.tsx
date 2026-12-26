"use client"

import styles from "@/widgets/profile-info/ui/ProfileInfo/ProfileInfo.module.scss";
import Verifed from "@/shared/ui/verifed/Verifed";
import {VerifyEmailButton} from "@/widgets/profile-info/ui/VerifyEmailButton/VerifyEmailButton";
import {useCallback, useEffect, useState} from "react";
import {VerifyEmailModal} from "@/features/verify-email/ui/VerifyEmailModal/VerifyEmailModal";
import {verifyApi} from "@/features/verify-email/api/verify.api";

export default function VerifyEmailBlock({email, isVerifed}: {email: string, isVerifed: boolean}){
    const [isOpen, setIsOpen] = useState<boolean>(false)

    const handleClick = async () => {
        const localPath = `timer_end_${email}`;
        const endOfTimer = Number(localStorage.getItem(localPath) || 0);

        if (endOfTimer <= Date.now()) {
            localStorage.setItem(localPath, String(Date.now() + 60 * 1000));
            await verifyApi.sendCode();
        }

        setIsOpen(true);
    };

    const handleClose = useCallback(() => {setIsOpen(false)}, [])

    return (
        <div className={styles.labelRow}>
            <label htmlFor="profile-email" className={styles.label}>
                Email Address
            </label>

            {isVerifed ? <Verifed/> : <VerifyEmailButton onClick={handleClick}/>}

            {isOpen && <VerifyEmailModal email={email} isOpen={isOpen} onClose={handleClose}/>}
        </div>
    )
}