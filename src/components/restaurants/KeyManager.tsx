import React, { useState, useEffect } from 'react';
import { LuKey, LuEye, LuEyeOff, LuSave, LuTrash2 } from 'react-icons/lu';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { agentService } from '../../services/agentService';
import { RestaurantApiKey } from '../../types/agent';
import { toast } from 'react-toastify';