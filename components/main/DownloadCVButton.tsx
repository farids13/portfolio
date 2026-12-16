"use client";

import React from "react";

import Button from "../ui/Button";

import { profile } from '@/data/portfolio';
import { useI18n } from '@/hooks/useI18n';

interface DownloadCVButtonProps {
  className?: string;
}

const DownloadCVButton = ({ className = '' }: DownloadCVButtonProps) => {
  const { t } = useI18n();
  return <Button className={className} onClick={() => window.open(profile.cvUrl, '_blank', 'noopener,noreferrer')}>{t('downloadCV')}</Button>;
};

export default DownloadCVButton;
