/**
 * Intake Actions (Server Actions)
 * 
 * Server-side actions for intake operations.
 * Unified API for both planner capture and client self-service.
 * 
 * Based on: docs/ARCHITECTURE.md (Section 3.2)
 */

'use server'

import { intakeService } from '@/lib/services/intake-service';
import type { Intake, IntakeStatus, IntakeCreator, ActionResult } from '@/types/domain';
import { revalidatePath } from 'next/cache';

// ============================================
// QUERY ACTIONS
// ============================================

/**
 * Get intake by ID (for planner)
 */
export async function getIntake(id: string): Promise<Intake | null> {
    return intakeService.getIntake(id);
}

/**
 * Get intake by token (for client)
 */
export async function getIntakeByToken(token: string): Promise<Intake | null> {
    return intakeService.getIntakeByToken(token);
}

/**
 * Get all intakes
 */
export async function getAllIntakes(): Promise<Intake[]> {
    return intakeService.getAllIntakes();
}

/**
 * Get pending intakes
 */
export async function getPendingIntakes(): Promise<Intake[]> {
    return intakeService.getPendingIntakes();
}

/**
 * Get status counts
 */
export async function getIntakeStatusCounts(): Promise<Record<IntakeStatus, number>> {
    return intakeService.getStatusCounts();
}

// ============================================
// MUTATION ACTIONS
// ============================================

/**
 * Create new intake (from planner capture)
 */
export async function createIntake(
    data: Partial<Intake>,
    createdBy: IntakeCreator = 'planner',
    plannerId: string = 'default-planner'
): Promise<ActionResult<Intake>> {
    const result = await intakeService.createIntake(data, createdBy, plannerId);

    if (result.success) {
        revalidatePath('/planner/events');
        revalidatePath('/planner/intakes');
    }

    return result;
}

/**
 * Generate shareable link for intake
 */
export async function generateIntakeLink(intakeId: string): Promise<ActionResult<{ token: string; url: string }>> {
    return intakeService.generateShareLink(intakeId);
}

/**
 * Update intake (by ID, for planner)
 */
export async function updateIntake(
    id: string,
    data: Partial<Intake>
): Promise<ActionResult<Intake>> {
    const result = await intakeService.updateIntake(id, data);

    if (result.success) {
        revalidatePath(`/planner/intakes/${id}`);
    }

    return result;
}

/**
 * Update intake by token (for client)
 */
export async function updateIntakeByToken(
    token: string,
    data: Partial<Intake>
): Promise<ActionResult<Intake>> {
    const result = await intakeService.updateIntakeByToken(token, data);

    if (result.success) {
        revalidatePath(`/intake/${token}`);
    }

    return result;
}

/**
 * Submit intake (mark as complete)
 */
export async function submitIntake(id: string): Promise<ActionResult<Intake>> {
    const result = await intakeService.submitIntake(id);

    if (result.success) {
        revalidatePath('/planner/events');
        revalidatePath('/planner/intakes');
    }

    return result;
}

/**
 * Submit intake by token (from client portal)
 */
export async function submitIntakeByToken(token: string): Promise<ActionResult<Intake>> {
    const result = await intakeService.submitIntakeByToken(token);

    if (result.success) {
        revalidatePath('/planner/events');
        revalidatePath('/planner/intakes');
    }

    return result;
}

/**
 * Convert intake to event
 */
export async function convertIntakeToEvent(
    intakeId: string,
    plannerId: string = 'default-planner'
): Promise<ActionResult<{ intake: Intake; eventId: string }>> {
    const result = await intakeService.convertToEvent(intakeId, plannerId);

    if (result.success) {
        revalidatePath('/planner/events');
        revalidatePath('/planner/intakes');
    }

    return result;
}

/**
 * Delete intake
 */
export async function deleteIntake(id: string): Promise<ActionResult<void>> {
    const result = await intakeService.deleteIntake(id);

    if (result.success) {
        revalidatePath('/planner/intakes');
    }

    return result;
}
