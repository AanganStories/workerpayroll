    /* ==========================================================================
       1. INLINE SVG ICON LIBRARY & NATURAL GUJARATI + ENGLISH DICTIONARY
       ========================================================================== */
    const ICONS = {
      'building-2': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>',
      'layout-dashboard': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>',
      'users': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      'user-check': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>',
      'user-plus': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>',
      'user-x': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" x2="22" y1="8" y2="13"/><line x1="22" x2="17" y1="8" y2="13"/></svg>',
      'user': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
      'edit': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
      'history': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>',
      'arrow-right': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
      'calendar-check': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/><path d="m9 16 2 2 4-4"/></svg>',
      'wallet': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
      'calculator': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>',
      'book-open': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
      'indian-rupee': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12"/><path d="M6 8h12"/><path d="m6 13 8.5 8"/><path d="M6 13h3"/><path d="M9 13c6.667 0 6.667-10 0-10"/></svg>',
      'bar-chart-3': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>',
      'settings': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
      'log-out': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',
      'menu': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
      'x': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
      'search': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
      'moon': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
      'sun': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
      'panel-left': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/></svg>',
      'check-circle': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
      'trending-up': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
      'alert-circle': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
      'arrow-left': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
      'check-check': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 7 17l-5-5"/><path d="m22 10-7.5 7.5L13 16"/></svg>',
      'lock': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
      'download': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
      'printer': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect width="12" height="8" x="6" y="14"/></svg>',
      'refresh-cw': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.64 9A7 7 0 0 1 18.36 7L20 12"/><path d="M18.36 15A7 7 0 0 1 5.64 17L4 12"/></svg>',
      'wifi': '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/></svg>'
    };

    function icon(name) {
      return ICONS[name] || '';
    }

    const I18N = {
      en: {
        admin_role_label: 'Admin',
        nav_section: 'Workforce & Payroll',
        nav_dashboard: 'Dashboard',
        nav_workers: 'Workers',
        nav_attendance: 'Attendance',
        nav_advances: 'Advances',
        nav_salary: 'Salary Statement',
        nav_ledger: 'Salary Ledger',
        nav_payments: 'Payments',
        nav_reports: 'Reports',
        nav_settings: 'Settings',
        nav_menu: 'Menu',
        collapse_menu: 'Collapse Menu',
        switch_theme: 'Switch Light / Dark Mode',
        toggle_offline: 'Toggle Online / Offline Sync',
        search_placeholder: 'Search workers',
        online: 'Online',
        offline: 'Offline',
        queued: 'Queued',
        dash_title: 'Payroll & Workforce Overview',
        dash_sub_suffix: 'Sunday is a normal working day',
        btn_add_worker: 'Add Worker',
        btn_mark_att: 'Mark Attendance',
        btn_give_adv: 'Give Advance',
        btn_pay_sal: 'Pay Salary',
        btn_reports: 'View Reports',
        kpi_total_workers: 'Total Workers',
        kpi_active_workers: 'Active Workers',
        kpi_present_today: 'Present Today',
        kpi_absent_today: 'Absent Today',
        kpi_earned_month: 'Salary Earned (Month)',
        kpi_adv_given: 'Advance Given',
        kpi_sal_paid: 'Salary Paid',
        kpi_outstanding: 'Total Outstanding',
        meta_active: 'Active',
        meta_archived: 'Archived',
        meta_half_days: 'Includes Half-Days',
        meta_zero_wage: 'Zero wage applied',
        meta_att_based: 'Attendance-based',
        meta_single_ded: 'Single deduction ledger',
        meta_disbursed: 'Cash + UPI disbursed',
        meta_pending_months: 'Pending across months',
        chart_title: 'Monthly Salary Overview',
        chart_badge: 'Last 6 Months',
        today_att_title: "Today's Attendance Summary",
        present_pct: 'Present',
        active_workforce: 'Active Workforce',
        present_half: 'Present / Half-Day',
        absent_label: 'Absent Today',
        sunday_rule: 'Sunday Rule',
        normal_working_day: 'Normal Working Day',
        recent_tx: 'Recent Transactions',
        all_payments: 'All Payments',
        recent_act: 'Recent Worker Activities',
        workers_title: 'Workers Directory',
        workers_sub: 'Manage worker details, attendance and salary in one place.',
        workers_empty_title: 'No workers added yet',
        workers_empty_hint: 'Add a worker to start recording attendance and payroll.',
        workers_filter_empty_title: 'No workers match this search or filter.',
        attendance_empty_title: 'No active workers yet',
        attendance_empty_hint: 'Add a worker from Workers before recording attendance.',
        filter_all: 'All Status',
        filter_active: 'Active',
        filter_archived: 'Archived',
        th_id: 'ID',
        th_worker: 'Worker Name',
        th_mobile: 'Mobile',
        th_joined: 'Joined',
        th_daily_wage: 'Daily Wage',
        th_net_bal: 'Net Balance',
        th_status: 'Status',
        th_actions: 'Actions',
        btn_profile: 'Profile',
        btn_edit: 'Edit',
        btn_archive: 'Archive',
        btn_restore: 'Restore',
        btn_back_workers: 'Back to Workers',
        profile_adv_deficit: 'Advance Deficit',
        profile_auto_rec: 'Auto-recovers from next attendance',
        profile_payable_due: 'Payable Due',
        profile_minus_warn: 'Minus Balance Active',
        profile_minus_desc: 'This worker has taken more advance than earned so far. Future daily wages will automatically recover this minus balance before any salary becomes payable.',
        lbl_total_earned: 'Total Earned',
        lbl_total_adv: 'Total Advances',
        lbl_total_paid: 'Total Paid',
        ledger_carry_title: 'Month-Wise Carry-Forward Ledger',
        adv_history: 'Advance History',
        sal_payments: 'Salary Payments',
        att_title: 'Daily Attendance Register',
        att_sub: 'Choose a date and mark attendance for your workers.',
        btn_all_present: 'Mark All Present',
        att_progress_title: 'Attendance progress',
        att_progress_marked: 'workers marked',
        att_save_hint: 'Mark workers as they arrive. Saving progress will not lock today; you can update it until 11:50 PM.',
        btn_save_attendance: 'Save Progress',
        att_saved: 'Progress Saved',
        att_save_success: 'Attendance progress saved. You can still update it until 11:50 PM.',
        att_auto_save_note: 'Attendance is finalized automatically at 11:50 PM. Until then, saved attendance remains editable.',
        att_auto_saved: 'Attendance for this date was finalized automatically.',
        att_finalized: 'Finalized',
        att_view_only: 'View only',
        att_submitted_readonly: 'This attendance is finalized and view-only. You can review it, but cannot change it.',
        att_past_readonly: 'This is a past date. Attendance is view-only.',
        att_draft_saved: 'Progress Saved',
        att_saved_by: 'Progress saved by',
        att_worker_with_record: 'worker with attendance',
        att_workers_with_records: 'workers with attendance',
        att_no_attendance: 'No attendance recorded for this date.',
        att_date_status: 'Attendance recorded',
        att_locked_warn: 'This month is LOCKED in Salary Statement. Reopen the statement with authorization before editing past attendance.',
        th_mark_status: 'Mark Status',
        th_day_wage: 'Day Wage',
        th_live_bal: 'Live Net Balance',
        st_present: 'Present',
        st_half: 'Half Day',
        st_absent: 'Absent',
        st_holiday: 'Holiday',
        recovering_adv: 'Recovering Advance',
        not_joined: 'Not Joined Yet',
        adv_title: 'Advance Management',
        adv_sub: 'Record an advance and keep the worker’s balance up to date.',
        adv_form_title: 'Issue Worker Advance',
        lbl_select_worker: 'Select Worker',
        lbl_quick_amt: 'Quick Amount or Custom (₹)',
        ph_adv_amt: 'Enter advance amount',
        lbl_date: 'Date',
        lbl_time: 'Time',
        lbl_recorded_by: 'Recorded by',
        actor_not_recorded: 'Not recorded',
        att_marked_by: 'Marked by',
        att_submitted_by: 'Submitted by',
        time_not_recorded: 'Older payment · time not recorded',
        no_payments: 'No salary payments have been recorded yet.',
        receipt_saved: 'Receipt image saved.',
        receipt_saved_status: 'Receipt saved',
        receipt_save_optional: 'Payment saved. Save the receipt image if you want, or close this window.',
        receipt_save_failed: 'Could not save the receipt image.',
        lbl_pay_mode: 'Payment Mode',
        lbl_ref_opt: 'Reference ID (Optional)',
        lbl_upi_req: 'UPI Transaction ID (Required) *',
        lbl_reason_opt: 'Reason (Optional)',
        btn_save_adv: 'Save Advance Entry',
        adv_hist_title: 'Advance Summary & History',
        lbl_curr_net: 'Current Net Balance',
        lbl_max_adv_cap: 'Max Advance Cap',
        err_adv_over: 'Over-Advance Blocked: Maximum allowed advance is',
        err_upi_min: 'Enter a valid UPI/UTR transaction ID using 6–15 letters or numbers.',
        err_upi_dup: 'This UPI / UTR reference is already used.',
        warn_adv_minus: 'Warning: Giving this advance will put the worker into Minus (-₹), which will auto-recover from future attendance. Projected balance:',
        ok_adv_valid: 'Valid Advance: Projected Net Balance after deduction will be',
        sal_title: 'Monthly Salary Statement',
        sal_sub: 'Review monthly salary and carry-forward balances.',
        th_prev_cf: 'Prev Carry-Fwd',
        th_earned_bonus: 'Earned + Bonus',
        th_month_adv: 'Month Adv',
        th_paid: 'Paid',
        th_closing_net: 'Closing Net',
        st_locked: 'Locked',
        st_open: 'Open',
        btn_bonus: 'Bonus',
        btn_reopen: 'Reopen',
        btn_lock: 'Lock Statement',
        ledger_title: 'Month-Wise Salary Ledger',
        ledger_sub: 'Review month-wise salary, advance and payment history.',
        cum_ledger: 'Cumulative Ledger',
        st_settled: 'Settled',
        lbl_open_cf: 'Opening Carry-Fwd',
        lbl_sal_earned: 'Salary Earned',
        lbl_adv_ded: 'Advance Deducted',
        pay_title: 'Salary Payments',
        pay_sub: 'Pay older pending salary first and keep every worker’s balance accurate.',
        pay_form_title: 'Salary Payment',
        lbl_pay_amt: 'Payment Amount (₹)',
        ph_pay_amt: 'Enter amount within pending balance',
        lbl_notes_opt: 'Notes (Optional)',
        btn_confirm_pay: 'Confirm Payment',
        pay_hist_title: 'Payment History & Receipts',
        btn_receipt: 'Receipt',
        btn_save_receipt_image: 'Save Receipt Image',
        pay_blocked_minus: 'No salary due for this worker (balance is 0 or Minus):',
        pay_settled_all: 'No salary due for this worker (balance is 0 or Minus).',
        lbl_max_payable: 'Maximum Payable Pending:',
        btn_pay_full: 'Pay Full',
        btn_pay_half: 'Pay Half',
        err_overpay: 'Error: Cannot enter an amount higher than pending salary of',
        ok_pay_valid: 'Payment is valid. Remaining pending balance:',
        rep_title: 'Payroll & Financial Reports',
        rep_sub: 'View and export worker, salary, advance and outstanding reports.',
        btn_export_csv: 'Export CSV',
        btn_print_pdf: 'Print / PDF',
        set_title: 'System & Business Settings',
        set_sub: 'Manage company details and payroll rules.',
        lbl_comp_name: 'Company Name (Top-Left Logo Header)',
        lbl_admin_name: 'Admin Name (Top-Left Header)',
        lbl_def_wage: 'Default Daily Wage (₹)',
        lbl_half_mult: 'Half-Day Wage Multiplier',
        lbl_max_buf: 'Max Over-Advance Buffer (Days of Daily Wage)',
        lbl_hol_rule: 'Holiday Wage Rule',
        btn_save_set: 'Save Settings',
        btn_reset_demo: 'Reset Demo Data (5 Workers)',
        btn_cancel: 'Cancel',
        btn_close_receipt: 'Close',
        btn_save: 'Save',
        mode_cash: 'Cash',
        mode_upi: 'UPI',
        modal_add_worker_title: 'Add New Worker',
        modal_edit_worker_title: 'Edit Worker',
        lbl_full_name: 'Full Name *',
        lbl_mobile_10: 'Mobile Number (10 Digits) *',
        lbl_worker_email: 'Email Address *',
        lbl_wage_range: 'Daily Wage (₹100 – ₹50,000) *',
        lbl_join_date: 'Joining Date *',
        lbl_trade_notes: 'Trade / Notes',
        err_email_dup: 'This email address is already registered to another worker.',
        btn_save_worker: 'Save Worker',
        btn_update_worker: 'Update Worker',
        err_name_short: 'Please enter a valid worker name (at least 2 characters).',
        err_mobile_invalid: 'Enter a valid 10-digit Indian mobile number.',
        err_mobile_dup: 'Duplicate mobile number: Already registered to another worker.',
        err_wage_invalid: 'Daily wage must be between ₹100 and ₹50,000.',
        modal_confirm_pay_title: 'Confirm Salary Payment',
        modal_confirm_pay_desc: 'Please check the payment details before saving:',
        modal_confirm_minus_title: 'Confirm Minus-Balance Advance',
        btn_confirm_and_save: 'Confirm & Save',
        btn_confirm_issue_adv: 'Confirm & Issue Advance',
        receipt_title: 'Payment Receipt',
        receipt_voucher_sub: 'Salary Disbursement Voucher · Recorded by:',
      }
    };

    function t(key) {
      return I18N.en[key] || key;
    }



    function getWorkerDisplayName(w) {
      return w.name;
    }

    function getAdminDisplayName() {
      return window.SeleryAuth.getSession()?.name || state.settings.adminName || 'Administrator';
    }

    function getCurrentAdminActor() {
      return String(window.SeleryAuth.getSession()?.name || state.settings.adminName || '').trim() || 'Administrator';
    }

    function canAccessFullPayroll() {
      return window.SeleryAuth.getSession()?.permission === 'full';
    }

    /* ==========================================================================
       2. LOCAL STORAGE & DEFAULT STATE
       ========================================================================== */
    function buildDefaultState() {
      const todayISO = getLocalDateISO();

      return {
        settings: {
          companyName: 'SeleryWorker Private Limited',
          adminName: 'Administrator',
          adminRole: 'Admin',
          defaultDailyWage: '',
          halfDayRatio: 0.5,
          holidayPaid: false,
          maxOverAdvanceDays: 10,
        },
        workers: [],
        attendance: {},
        attendanceActors: {},
        attendanceDraftSaves: {},
        attendanceSubmissions: {},
        advances: [],
        salaryPeriods: [],
        payments: [],
        activityLogs: [],
        activeRoute: 'workers',
        selectedWorkerId: null,
        selectedAttendanceDate: todayISO,
        selectedSalaryMonth: todayISO.slice(0, 7),
        selectedProfileMonth: todayISO.slice(0, 7),
        selectedProfileDate: todayISO,
        selectedAdvanceHistoryWorkerId: null,
        selectedAdvanceHistoryMonth: todayISO.slice(0, 7),
        selectedSalaryHistoryWorkerId: null,
        selectedSalaryHistoryMonth: todayISO.slice(0, 7),
        selectedLedgerWorkerId: null,
        selectedPaymentWorkerId: null,
        selectedAdvanceWorkerId: null,
        advanceReturnToProfile: null,
        advanceReturnRoute: null,
        advanceDraft: null,
        advanceDraftByWorker: {},
        advanceHistoryReturnRoute: 'profile',
        workerFilter: 'ACTIVE',
        reportType: 'WORKER_WISE',
        searchQuery: '',
      };
    }

    let attendanceDraftMigrationPending = false;
    let companyNameMigrationPending = false;

    async function loadOnlineState() {
      if (!window.SelerySheets?.isConfigured()) {
        throw new Error('Google Sheets backend is not configured yet.');
      }
      document.body.classList.add('is-loading');
      try {
        return await window.SelerySheets.bootstrap();
      } finally {
        document.body.classList.remove('is-loading');
      }
    }

    let state = buildDefaultState();
    let monthPaymentSelection = { workerId: null, month: null };
    let lastAttendanceAction = { key: '', timestamp: 0 };
    let lastKnownLocalDate = getLocalDateISO();
    let attendanceDateWasManuallyChanged = false;
    let attendanceAutoSaveTimer = null;

    function isDuplicateAttendanceAction(key) {
      const now = Date.now();
      if (lastAttendanceAction.key === key && now - lastAttendanceAction.timestamp < 300) return true;
      lastAttendanceAction = { key, timestamp: now };
      return false;
    }

    function getLocalDateISO(date = new Date()) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }

    function getAttendanceStartDate() {
      const today = getLocalDateISO();
      const dates = state.workers
        .map(worker => worker.joiningDate)
        .concat(Object.keys(state.attendance).map(key => key.slice(0, 10)))
        .concat(Object.keys(state.attendanceDraftSaves), Object.keys(state.attendanceSubmissions))
        .filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date) && date <= today)
        .sort();
      return dates[0] || today;
    }

    function hasAttendanceForWorker(date, workerId) {
      return ['PRESENT', 'HALF_DAY', 'ABSENT', 'HOLIDAY'].includes(state.attendance[`${date}_${workerId}`]);
    }

    function hasAttendanceForDate(date) {
      return state.workers.some(worker => hasAttendanceForWorker(date, worker.id));
    }

    function isAttendanceDateReadOnly(date) {
      return date !== getLocalDateISO() || Boolean(state.attendanceSubmissions[date]);
    }

    function isAttendanceAutoSaveDue(date) {
      const now = new Date();
      const deadline = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 50, 0, 0);
      return getLocalDateISO(now) === date && now >= deadline;
    }

    function saveAttendanceSubmission(date, autoSaved = false) {
      const submittedBy = autoSaved ? 'System (auto-save)' : getCurrentAdminActor();
      state.attendanceSubmissions[date] = {
        submittedAt: new Date().toISOString(),
        autoSaved,
        submittedBy
      };
      logActivity(`${autoSaved ? t('att_auto_saved') : t('btn_save_attendance')} (${formatDateIN(date)})`, submittedBy);
    }

    function saveAttendanceDraft(date) {
      const savedBy = getCurrentAdminActor();
      state.attendanceDraftSaves[date] = {
        savedAt: new Date().toISOString(),
        savedBy
      };
      logActivity(`${t('btn_save_attendance')} (${formatDateIN(date)})`, savedBy);
    }

    function autoSubmitAttendance(date) {
      if (state.attendanceSubmissions[date]) return false;
      const hasAttendance = Object.keys(state.attendance).some(key => key.startsWith(`${date}_`));
      if (!hasAttendance) return false;

      saveAttendanceSubmission(date, true);
      if (state.activeRoute === 'attendance' && state.selectedAttendanceDate === date) renderActiveView();
      showToast(t('att_auto_saved'));
      return true;
    }

    function syncAttendanceDateForLocalDay(today = getLocalDateISO()) {
      if (today === lastKnownLocalDate) return false;

      const previousDate = lastKnownLocalDate;
      lastKnownLocalDate = today;
      if (attendanceDateWasManuallyChanged || state.selectedAttendanceDate !== previousDate) return false;

      state.selectedAttendanceDate = today;
      attendanceDateWasManuallyChanged = false;
      saveState();
      if (state.activeRoute === 'attendance') renderActiveView();
      return true;
    }

    function scheduleAttendanceAutoSave() {
      if (attendanceAutoSaveTimer !== null) {
        window.clearTimeout(attendanceAutoSaveTimer);
        attendanceAutoSaveTimer = null;
      }

      const now = new Date();
      const today = getLocalDateISO(now);
      syncAttendanceDateForLocalDay(today);
      const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
      autoSubmitAttendance(getLocalDateISO(yesterday));

      const deadline = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 50, 0, 0);
      if (now >= deadline) {
        autoSubmitAttendance(today);
        deadline.setDate(deadline.getDate() + 1);
      }
      const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      const nextCheck = deadline < nextMidnight ? deadline : nextMidnight;
      attendanceAutoSaveTimer = window.setTimeout(() => {
        attendanceAutoSaveTimer = null;
        scheduleAttendanceAutoSave();
      }, Math.max(50, nextCheck.getTime() - now.getTime()));
    }

    function handleAttendanceAppResume() {
      if (document.visibilityState !== 'visible') return;
      scheduleAttendanceAutoSave();
    }

    function saveState() {
      if (!window.SelerySheets?.isConfigured()) {
        showLocalGate('Payroll service is unavailable. Please contact your administrator.', true);
        return Promise.resolve(false);
      }
      updateSyncUI('syncing');
      return window.SelerySheets.queueSave(state).then(saved => {
        updateSyncUI(saved ? 'saved' : navigator.onLine ? 'error' : 'offline');
        return saved;
      });
    }

    /* ==========================================================================
       3. FORMATTING & SIGNED CARRY-FORWARD FINANCIAL ENGINE (SUPPORTS MINUS -₹)
       ========================================================================== */
    function formatINR(num) {
      const val = Number(num) || 0;
      const absFormatted = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
      }).format(Math.abs(val));
      return val < 0 ? `-${absFormatted}` : absFormatted;
    }

    function parseAmount(value) {
      const amount = Number(String(value ?? '').replace(/,/g, ''));
      return Number.isFinite(amount) ? amount : 0;
    }

    function isDuplicateWorkerEmail(email, excludedWorkerId = null) {
      const normalizedEmail = String(email || '').trim().toLowerCase();
      return state.workers.some(worker =>
        worker.id !== excludedWorkerId &&
        String(worker.email || '').trim().toLowerCase() === normalizedEmail
      );
    }

    function isValidUpiReference(value) {
      return /^[A-Za-z0-9]{6,15}$/.test(String(value || '').trim());
    }

    function isDuplicateUpiReference(value) {
      const normalizedReference = String(value || '').trim().toUpperCase();
      if (!normalizedReference) return false;
      const hasReference = (entry, field) =>
        String(entry.mode || '').toUpperCase() === 'UPI' &&
        String(entry[field] || '').trim().toUpperCase() === normalizedReference;
      return state.advances.some(entry => hasReference(entry, 'ref')) ||
        state.payments.some(entry => hasReference(entry, 'upiRef'));
    }

    function formatIndianAmount(value) {
      const digits = String(value ?? '').replace(/\D/g, '').replace(/^0+(?=\d)/, '');
      if (digits.length <= 3) return digits;
      const prefix = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
      return `${prefix},${digits.slice(-3)}`;
    }

    function enhanceAmountInputs(root) {
      root.querySelectorAll('input[type="number"]:not([name="maxOverAdvanceDays"])').forEach(input => {
        if (input.dataset.formattedAmount === 'true') return;
        input.dataset.formattedAmount = 'true';
        input.type = 'text';
        input.inputMode = 'numeric';
        input.autocomplete = 'off';
        input.pattern = '[0-9,]*';

        const updateValue = () => {
          const currentValue = input.value;
          const cursor = input.selectionStart ?? currentValue.length;
          const digitsBeforeCursor = currentValue.slice(0, cursor).replace(/\D/g, '').length;
          const formattedValue = formatIndianAmount(currentValue);
          input.value = formattedValue;

          let nextCursor = 0;
          let digitsSeen = 0;
          while (nextCursor < formattedValue.length && digitsSeen < digitsBeforeCursor) {
            if (/\d/.test(formattedValue[nextCursor])) digitsSeen++;
            nextCursor++;
          }
          input.setSelectionRange(nextCursor, nextCursor);

          const amount = parseAmount(formattedValue);
          const min = input.getAttribute('min');
          const max = input.getAttribute('max');
          const belowMin = min !== null && formattedValue !== '' && amount < Number(min);
          const aboveMax = max !== null && formattedValue !== '' && amount > Number(max);
          input.setCustomValidity(belowMin || aboveMax
            ? `Enter an amount${min !== null ? ` of at least ${formatIndianAmount(min)}` : ''}${min !== null && max !== null ? ' and' : ''}${max !== null ? ` no more than ${formatIndianAmount(max)}` : ''}.`
            : '');
        };

        input.addEventListener('input', updateValue);
        input.addEventListener('blur', updateValue);
        input.value = formatIndianAmount(input.value);
        const amount = parseAmount(input.value);
        const min = input.getAttribute('min');
        const max = input.getAttribute('max');
        input.setCustomValidity(
          input.value !== '' && ((min !== null && amount < Number(min)) || (max !== null && amount > Number(max)))
            ? `Enter a valid amount${min !== null ? ` of at least ${formatIndianAmount(min)}` : ''}${min !== null && max !== null ? ' and' : ''}${max !== null ? ` no more than ${formatIndianAmount(max)}` : ''}.`
            : ''
        );
      });
    }

    function formatSignedINR(num) {
      const val = Number(num) || 0;
      if (val > 0) return `+${formatINR(val)}`;
      return formatINR(val);
    }

    function formatDateIN(isoDate) {
      if (!isoDate) return '—';
      const parts = isoDate.split('-');
      if (parts.length !== 3) return isoDate;
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    function getWorker(id) {
      return state.workers.find(w => w.id === id) || {
        id,
        name: 'Unknown Worker',
        dailyWage: 0,
        mobile: '—',
        joiningDate: '2026-01-01',
        status: 'ACTIVE'
      };
    }

    function getMonthLabel(monthKey, locale = 'en-US') {
      const [y, m] = monthKey.split('-');
      const d = new Date(Number(y), Number(m) - 1, 1);
      return d.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
    }

    function getPeriodTitle(p) {
      return p.monthLabel;
    }

    function getOrCreateSalaryPeriod(workerId, monthKey) {
      let period = state.salaryPeriods.find(p => p.workerId === workerId && p.month === monthKey);
      if (!period) {
        period = {
          id: `SAL_${monthKey}_${workerId}`,
          workerId,
          month: monthKey,
          monthLabel: getMonthLabel(monthKey),
          earned: 0,
          bonus: 0,
          advances: 0,
          deductions: 0,
          paid: 0,
          locked: false
        };
        state.salaryPeriods.push(period);
      }
      return period;
    }

    function getAttendanceWageForStatus(worker, status) {
      if (!status) return 0;
      if (status === 'PRESENT') return worker.dailyWage;
      if (status === 'HALF_DAY') return Math.round(worker.dailyWage * state.settings.halfDayRatio);
      if (status === 'HOLIDAY' && state.settings.holidayPaid) return worker.dailyWage;
      return 0;
    }

    function getWorkerMonthlyAttendance(workerId, monthKey) {
      const summary = { present: 0, half: 0, absent: 0, holiday: 0, unmarked: 0 };
      const prefix = `_` + workerId;

      Object.keys(state.attendance).forEach(key => {
        if (!key.endsWith(prefix)) return;
        const date = key.slice(0, 10);
        if (!date.startsWith(monthKey)) return;
        const status = state.attendance[key];
        if (status === 'PRESENT') summary.present++;
        else if (status === 'HALF_DAY') summary.half++;
        else if (status === 'ABSENT') summary.absent++;
        else if (status === 'HOLIDAY') summary.holiday++;
      });
      return summary;
    }

    function logActivity(text, actor = getCurrentAdminActor()) {
      const now = new Date().toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit'
      });
      state.activityLogs.unshift({ time: now, text, actor });
      if (state.activityLogs.length > 35) state.activityLogs.pop();

      return saveState();
    }

    function getWorkerFinancials(workerId) {
      const periods = state.salaryPeriods
        .filter(p => p.workerId === workerId)
        .sort((a, b) => a.month.localeCompare(b.month));

      let totalEarned = 0;
      let totalAdvances = 0;
      let totalPaid = 0;
      let runningBalance = 0;

      const breakdown = periods.map(p => {
        const openingBalance = runningBalance;
        const gross = p.earned + (p.bonus || 0);
        const netMonthDelta = gross - (p.advances || 0) - (p.deductions || 0);
        const closingBalance = openingBalance + netMonthDelta - (p.paid || 0);

        totalEarned += gross;
        totalAdvances += (p.advances || 0);
        totalPaid += (p.paid || 0);
        runningBalance = closingBalance;

        return {
          ...p,
          openingBalance,
          gross,
          netDue: netMonthDelta,
          pending: closingBalance
        };
      });

      return {
        breakdown,
        totalEarned,
        totalAdvances,
        totalPaid,
        netBalance: runningBalance,
        totalOutstanding: Math.max(0, runningBalance),
        advanceDeficit: runningBalance < 0 ? Math.abs(runningBalance) : 0
      };
    }

    function showToast(msg) {
      const box = document.getElementById('toastContainer');
      while (box.children.length >= 2) {
        box.firstElementChild.remove();
      }
      const item = document.createElement('div');
      item.className = 'toast';
      item.textContent = msg;
      box.appendChild(item);
      setTimeout(() => item.remove(), 3400);
    }

    window.addEventListener('seleryworker-sync-error', event => {
      console.error('Payroll synchronization failed.', event.detail);
      showToast('Changes could not be saved. Please try again or contact your administrator.');
    });
    window.addEventListener('seleryworker-sync-conflict', () => {
      document.body.classList.add('has-stale-data');
      showToast('Another admin saved newer data. Reload to continue with the latest records.');
    });

    /* ==========================================================================
       4. BRANDING, RIGHT-SIDE MOBILE DRAWER & NAVIGATION
       ========================================================================== */
    const NAV_ITEMS = [
      { id: 'workers', labelKey: 'nav_workers', icon: 'users', mobile: true },
      { id: 'attendance', labelKey: 'nav_attendance', icon: 'calendar-check', mobile: true }
    ];

    function renderStaticChromeIcons() {
      document.getElementById('desktopSearchIcon').innerHTML = icon('search');
      document.getElementById('mobileMenuBtn').innerHTML = icon('menu');
      document.getElementById('sidebarCollapseBtn').innerHTML = `${icon('panel-left')}<span class="nav-label">${t('collapse_menu')}</span>`;
      document.getElementById('appLogoutBtn').innerHTML = `${icon('log-out')}<span class="nav-label">Logout</span>`;
      document.getElementById('drawerOfflineBtn').innerHTML = `${icon('wifi')}<span>${t('toggle_offline')}</span>`;
      const searchInput = document.getElementById('globalSearchInput');
      if (searchInput) searchInput.placeholder = t('search_placeholder');
    }

    function renderBrandHeaders() {
      const core = `
        <div class="company-logo-box" aria-label="SeleryWorker logo">
          <img src="assets/seleryworker-logo.png" alt="">
        </div>
        <div class="brand-admin-meta">
          <span class="company-name">${state.settings.companyName}</span>
          <span class="admin-identity">
            <span class="admin-status-dot"></span>
            <span>${getAdminDisplayName()}</span>
          </span>
        </div>
      `;

      document.getElementById('sidebarBrandBlock').innerHTML = `
        ${core}
        <button type="button" class="mobile-drawer-close" id="closeMobileDrawerBtn" aria-label="Close Navigation Drawer">
          ${icon('x')}
        </button>
      `;

      document.getElementById('mobileBrandBlock').innerHTML = core;

      const closeBtn = document.getElementById('closeMobileDrawerBtn');
      if (closeBtn) closeBtn.addEventListener('click', closeMobileDrawer);
    }

    function openMobileDrawer() {
      document.getElementById('appSidebar').classList.add('is-mobile-open');
      document.getElementById('drawerBackdrop').classList.add('is-open');
      document.body.classList.add('drawer-open');
    }

    function closeMobileDrawer() {
      document.getElementById('appSidebar').classList.remove('is-mobile-open');
      document.getElementById('drawerBackdrop').classList.remove('is-open');
      document.body.classList.remove('drawer-open');
    }

    function renderNavigation() {
      const visibleNavItems = NAV_ITEMS.filter(item => canAccessFullPayroll() || item.id === 'attendance');
      document.getElementById('sidebarNav').innerHTML = `
        <div class="nav-section-title">${t('nav_section')}</div>
        ${visibleNavItems.map(item => `
          <button type="button" class="nav-link ${(state.activeRoute === item.id || (item.id === 'workers' && ['profile', 'month-payment', 'advance-history', 'salary-history', 'advances'].includes(state.activeRoute))) ? 'active' : ''}" data-route="${item.id}">
            ${icon(item.icon)}
            <span class="nav-label">${t(item.labelKey)}</span>
          </button>
        `).join('')}
      `;

    }

    function updateSyncUI(status) {
      const pill = document.getElementById('syncStatusPill');
      const text = document.getElementById('syncStatusText');
      const isSyncing = status === 'syncing';
      const isOffline = status === 'offline';
      const hasError = status === 'error';
      pill.disabled = isSyncing;
      pill.classList.toggle('is-offline', isOffline);
      pill.classList.toggle('is-error', hasError);
      pill.title = isSyncing
        ? 'Saving to Google Sheets…'
        : isOffline
          ? 'Offline — changes not saved'
          : hasError
            ? 'Changes were not saved — retry or contact your administrator'
            : 'Payroll data is synced online';
      text.textContent = isSyncing ? 'Saving…' : isOffline ? 'Offline' : hasError ? 'Not saved' : 'Synced';
      const drawerOfflineBtn = document.getElementById('drawerOfflineBtn');
      if (drawerOfflineBtn) {
        drawerOfflineBtn.disabled = isSyncing;
        drawerOfflineBtn.title = pill.title;
        const syncLabel = isSyncing ? 'Syncing…' : isOffline || hasError ? 'Retry sync' : 'Sync now';
        drawerOfflineBtn.setAttribute('aria-label', syncLabel);
        drawerOfflineBtn.innerHTML = `${icon('refresh-cw')}<span>${syncLabel}</span>`;
      }
    }

    const MOBILE_WORKER_ROUTES = new Set(['workers', 'profile', 'month-payment', 'advance-history', 'salary-history', 'advances']);
    let paymentConfirmationPending = false;
    function updatePaymentFlowLock() {
      document.body.classList.toggle('payment-flow-locked', paymentConfirmationPending);
    }

    function setPaymentConfirmationPending(isPending) {
      paymentConfirmationPending = isPending;
      updatePaymentFlowLock();
    }

    const mobileTabMemory = {
      workers: {
        route: MOBILE_WORKER_ROUTES.has(state.activeRoute) ? state.activeRoute : 'workers',
        scrollY: 0
      },
      attendance: { route: 'attendance', scrollY: 0 }
    };

    function getMobileTabForRoute(route) {
      if (route === 'attendance') return 'attendance';
      return MOBILE_WORKER_ROUTES.has(route) ? 'workers' : null;
    }

    const APP_ROUTES = new Set([
      ...NAV_ITEMS.map(item => item.id),
      'profile',
      'month-payment',
      'advance-history',
      'salary-history',
      'advances'
    ]);

    function initializeRouteHistory() {
      const currentRoute = state.activeRoute;
      const existingState = window.history.state;
      const needsParentStack = ['profile', 'month-payment', 'advance-history', 'salary-history'].includes(currentRoute) ||
        (currentRoute === 'advances' && (state.advanceReturnRoute || state.advanceReturnToProfile));
      if (existingState &&
        existingState.payrollHistoryVersion === 1 &&
        APP_ROUTES.has(existingState.payrollRoute) &&
        (!needsParentStack || APP_ROUTES.has(existingState.backRoute))) {
        window.history.replaceState({
          ...existingState,
          payrollRoute: currentRoute,
          scrollY: window.scrollY
        }, '', window.location.href);
        return;
      }

      const routeStack = currentRoute === 'month-payment' || currentRoute === 'advance-history' || currentRoute === 'salary-history'
        ? ['workers', 'profile', currentRoute]
        : (currentRoute === 'profile'
          ? ['workers', 'profile']
          : (currentRoute === 'advances' && (state.advanceReturnRoute || state.advanceReturnToProfile)
            ? ['workers',
              ...(state.advanceReturnRoute === 'profile' || state.advanceReturnToProfile ? ['profile'] : []),
              'advances']
            : [currentRoute]));
      window.history.replaceState({
        payrollHistoryVersion: 1,
        payrollRoute: routeStack[0],
        backRoute: null,
        scrollY: 0
      }, '', window.location.href);
      for (let index = 1; index < routeStack.length; index += 1) {
        window.history.pushState({
          payrollHistoryVersion: 1,
          payrollRoute: routeStack[index],
          backRoute: routeStack[index - 1],
          scrollY: index === routeStack.length - 1 ? window.scrollY : 0
        }, '', window.location.href);
      }
    }

    function navigateBack(fallbackRoute = null) {
      if (paymentConfirmationPending) {
        navigateTo(fallbackRoute || state.activeRoute);
        return;
      }

      const backRoute = window.history.state?.backRoute;
      if (backRoute && (!fallbackRoute || backRoute === fallbackRoute)) {
        window.history.back();
        return;
      }
      if (fallbackRoute) navigateTo(fallbackRoute);
    }

    function handleAppHistoryPopState(event) {
      const route = event.state?.payrollRoute;
      if (!APP_ROUTES.has(route)) return;

      if (paymentConfirmationPending) {
        showToast('Confirm or cancel this payment before leaving.');
        window.history.pushState({
          payrollHistoryVersion: 1,
          payrollRoute: state.activeRoute,
          backRoute: route,
          scrollY: window.scrollY
        }, '', window.location.href);
        return;
      }

      navigateTo(route, Number(event.state.scrollY) || 0, false);
    }

    function bindMobileTabSwipe() {
      const viewContainer = document.getElementById('viewContainer');
      const mobileTabs = NAV_ITEMS.filter(item => item.mobile).map(item => item.id);
      let startX = null;
      let startY = null;

      viewContainer.addEventListener('touchstart', event => {
        const target = event.target instanceof Element ? event.target : null;
        const activeTab = getMobileTabForRoute(state.activeRoute);
        if (!window.matchMedia('(max-width: 768px)').matches ||
          !mobileTabs.includes(activeTab) ||
          event.touches.length !== 1 ||
          document.body.classList.contains('modal-open') ||
          document.body.classList.contains('drawer-open') ||
          document.body.classList.contains('payment-flow-locked') ||
          (target && target.closest('button, a, input, select, textarea, [contenteditable="true"], .custom-select-menu, .table-wrap'))) {
          startX = null;
          startY = null;
          return;
        }

        const touch = event.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
      }, { passive: true });

      viewContainer.addEventListener('touchend', event => {
        if (startX === null || startY === null || event.changedTouches.length !== 1) return;
        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - startX;
        const deltaY = touch.clientY - startY;
        const fromLeftEdge = startX <= 24 && deltaX >= 80;
        const fromRightEdge = startX >= document.documentElement.clientWidth - 24 && deltaX <= -80;
        startX = null;
        startY = null;
        if (Math.abs(deltaY) > 70) return;
        const historyState = window.history.state;
        if (historyState && historyState.backRoute && (fromLeftEdge || fromRightEdge)) {
          navigateBack();
          return;
        }
        if (Math.abs(deltaX) < 80) return;

        const currentTab = getMobileTabForRoute(state.activeRoute);
        const currentIndex = mobileTabs.indexOf(currentTab);
        const nextIndex = currentIndex + (deltaX < 0 ? 1 : -1);
        if (nextIndex >= 0 && nextIndex < mobileTabs.length) {
          navigateToMobileTab(mobileTabs[nextIndex]);
        }
      }, { passive: true });

      viewContainer.addEventListener('touchcancel', () => {
        startX = null;
        startY = null;
      }, { passive: true });
    }

    function navigateTo(route, restoreScrollY = 0, updateHistory = true) {
      if (!canAccessFullPayroll() && route !== 'attendance') {
        showToast('This admin account can only use Attendance.');
        return;
      }
      if (paymentConfirmationPending) {
        showToast('Confirm or cancel this payment before leaving.');
        return;
      }

      if (state.activeRoute === 'advances' && route !== 'advances') {
        captureAdvanceDraft();
      }

      if (route === 'advances' && state.activeRoute !== 'advances' && updateHistory) {
        state.advanceReturnRoute = state.activeRoute === 'profile' ? 'profile' : 'workers';
        if (state.advanceReturnRoute !== 'profile') {
          state.advanceReturnToProfile = null;
        }
      }

      if (updateHistory) {
        const currentHistoryState = window.history.state || {};
        window.history.replaceState({
          ...currentHistoryState,
          payrollHistoryVersion: 1,
          payrollRoute: state.activeRoute,
          scrollY: window.scrollY
        }, '', window.location.href);
        if (route !== state.activeRoute) {
          window.history.pushState({
            payrollHistoryVersion: 1,
            payrollRoute: route,
            backRoute: state.activeRoute,
            scrollY: restoreScrollY
          }, '', window.location.href);
        }
      }

      closeModal();
      const currentTab = getMobileTabForRoute(state.activeRoute);
      if (currentTab) {
        mobileTabMemory[currentTab] = { route: state.activeRoute, scrollY: window.scrollY };
      }

      state.activeRoute = route;
      const targetTab = getMobileTabForRoute(route);
      if (targetTab) {
        mobileTabMemory[targetTab] = { route, scrollY: restoreScrollY };
      }
      saveState();
      renderNavigation();
      renderActiveView();
      if (restoreScrollY > 0) {
        window.scrollTo(0, restoreScrollY);
      } else {
        window.scrollTo(0, 0);
      }
    }

    function navigateToMobileTab(tab) {
      if (getMobileTabForRoute(state.activeRoute) === tab) return;
      const destination = mobileTabMemory[tab];
      navigateTo(destination.route, destination.scrollY);
    }

    function bindMobileKeyboardLayout() {
      const viewport = window.visualViewport;
      if (!viewport) return;

      const textInputTypes = new Set([
        'text', 'search', 'url', 'tel', 'email', 'password', 'number',
        'date', 'month', 'time', 'datetime-local', 'week'
      ]);
      const updateKeyboardLayout = () => {
        const activeElement = document.activeElement;
        const hasEditableFocus = activeElement instanceof HTMLInputElement
          ? !activeElement.readOnly && textInputTypes.has(activeElement.type)
          : activeElement instanceof HTMLTextAreaElement
            ? !activeElement.readOnly
            : activeElement instanceof HTMLElement && activeElement.isContentEditable;
        const keyboardHeight = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop);
        const keyboardOpen = window.matchMedia('(max-width: 768px)').matches &&
          hasEditableFocus &&
          keyboardHeight > 120;
        document.body.classList.toggle('keyboard-open', keyboardOpen);
      };

      document.addEventListener('focusin', updateKeyboardLayout);
      document.addEventListener('focusout', () => window.setTimeout(updateKeyboardLayout, 0));
      window.addEventListener('resize', updateKeyboardLayout);
      viewport.addEventListener('resize', updateKeyboardLayout);
      viewport.addEventListener('scroll', updateKeyboardLayout);
      updateKeyboardLayout();
    }

    /* ==========================================================================
       5. MODALS & BOTTOM-SHEET HANDLER
       ========================================================================== */
    function openModal(title, bodyHtml, footerHtml) {
      const box = document.getElementById('modalBox');
      box.innerHTML = `
        <div class="modal-header">
          <h3 class="card-title">${title}</h3>
          <button type="button" class="icon-btn" id="closeModalBtn" aria-label="Close">${icon('x')}</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      `;
      enableInlineFormValidation(box);
      document.getElementById('modalBackdrop').classList.add('is-open');
      document.body.classList.add('modal-open');
      document.getElementById('closeModalBtn').addEventListener('click', closeModal);
      enhanceNativeSelects(box);
      enhanceAmountInputs(box);
    }

    function closeModal() {
      setPaymentConfirmationPending(false);
      document.getElementById('modalBackdrop').classList.remove('is-open');
      document.body.classList.remove('modal-open');
      releasePendingFormSubmissions();
    }

    function getPaymentTimestamp(payment) {
      if (payment.paidAt) {
        const timestamp = new Date(payment.paidAt).getTime();
        if (Number.isFinite(timestamp)) return timestamp;
      }
      const generatedId = String(payment.id || '').match(/^PAY_(\d{13})$/);
      return generatedId ? Number(generatedId[1]) : 0;
    }

    function formatPaymentTime(payment) {
      const timestamp = getPaymentTimestamp(payment);
      if (!timestamp) return t('time_not_recorded');
      const paidAt = new Date(timestamp);
      if (Number.isNaN(paidAt.getTime())) return t('time_not_recorded');
      return paidAt.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
      });
    }

    function getPaymentReceiptDetails(payment) {
      const worker = getWorker(payment.workerId);
      const allocationText = (payment.allocations || [])
        .map(allocation => `${getPeriodTitle(allocation)} (${formatINR(allocation.amount)})`)
        .join(', ');
      const modeLabel = payment.mode === 'Cash' ? t('mode_cash') : t('mode_upi');
      const rows = [
        [t('th_worker'), `${getWorkerDisplayName(worker)} (${worker.id})`],
        [t('lbl_date'), formatDateIN(payment.date)],
        [t('lbl_time'), formatPaymentTime(payment)],
        [t('lbl_pay_mode'), modeLabel],
        ['Recorded by', payment.createdBy || 'Not recorded'],
        ...(payment.upiRef ? [[t('lbl_ref_opt'), payment.upiRef]] : []),
        [t('ledger_title'), allocationText || '—']
      ];
      if (payment.notes) rows.push([t('lbl_notes_opt'), payment.notes]);
      return { rows };
    }

    function escapeReceiptText(value) {
      return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[character]);
    }

    function renderPaymentReceipt(payment) {
      const { rows } = getPaymentReceiptDetails(payment);
      return `
        <div class="receipt-card">
          <div class="receipt-card-header">
            <img class="receipt-company-logo" src="assets/seleryworker-logo.png" alt="">
            <strong>${escapeReceiptText(state.settings.companyName)}</strong>
            <span>${escapeReceiptText(t('receipt_title'))}</span>
            <span class="receipt-card-id">${escapeReceiptText(t('th_id'))}: ${escapeReceiptText(payment.id)}</span>
          </div>
          <div class="receipt-card-details">
            ${rows.map(([label, value]) => `
              <div class="receipt-card-line">
                <span>${escapeReceiptText(label)}</span>
                <strong>${escapeReceiptText(value)}</strong>
              </div>
            `).join('')}
          </div>
          <div class="receipt-card-total">
            <span>${escapeReceiptText('Amount Paid (₹)')}</span>
            <strong>${escapeReceiptText(formatINR(payment.amount))}</strong>
          </div>
          <div class="receipt-card-footer">${escapeReceiptText(t('receipt_voucher_sub'))} ${escapeReceiptText(payment.createdBy || 'Not recorded')}</div>
        </div>
      `;
    }

    async function downloadPaymentReceiptImage(payment) {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;

      const { rows } = getPaymentReceiptDetails(payment);
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Canvas is not available');

      const width = 1000;
      const rowHeight = 70;
      const rowsTop = 330;
      const totalTop = rowsTop + rows.length * rowHeight + 24;
      const footerTop = totalTop + 188;
      canvas.width = width;
      canvas.height = footerTop + 95;

      const fontFamily = '"Plus Jakarta Sans", sans-serif';
      context.fillStyle = '#F1F5F9';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.fillStyle = '#FFFFFF';
      context.fillRect(36, 36, width - 72, canvas.height - 72);
      context.fillStyle = '#0B132B';
      context.fillRect(36, 36, width - 72, 12);

      const logoImage = new Image();
      logoImage.src = 'assets/seleryworker-logo.png';
      await new Promise((resolve, reject) => {
        logoImage.onload = resolve;
        logoImage.onerror = () => reject(new Error('Company logo could not be loaded.'));
      });
      context.drawImage(logoImage, 76, 68, 72, 72);

      context.textAlign = 'left';
      context.fillStyle = '#0F172A';
      context.font = `700 36px ${fontFamily}`;
      context.fillText(state.settings.companyName, 164, 130, 700);
      context.textAlign = 'center';
      context.fillStyle = '#475569';
      context.font = `600 30px ${fontFamily}`;
      context.fillText('Salary Payment Receipt', width / 2, 184);
      context.fillStyle = '#64748B';
      context.font = `500 24px ${fontFamily}`;
      context.fillText(`${t('th_id')}: ${payment.id}`, width / 2, 232);

      context.strokeStyle = '#E2E8F0';
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(84, 270);
      context.lineTo(width - 84, 270);
      context.stroke();

      rows.forEach(([label, value], index) => {
        const y = rowsTop + index * rowHeight;
        context.textAlign = 'left';
        context.fillStyle = '#475569';
        context.font = `600 25px ${fontFamily}`;
        context.fillText(String(label), 90, y, 300);
        context.textAlign = 'right';
        context.fillStyle = '#0F172A';
        context.font = `600 27px ${fontFamily}`;
        context.fillText(String(value), width - 90, y, 500);
        context.strokeStyle = '#E2E8F0';
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(84, y + 24);
        context.lineTo(width - 84, y + 24);
        context.stroke();
      });

      context.fillStyle = '#ECFDF5';
      context.fillRect(84, totalTop, width - 168, 126);
      context.textAlign = 'left';
      context.fillStyle = '#059669';
      context.font = `700 28px ${fontFamily}`;
      context.fillText('Amount Paid (₹)', 112, totalTop + 76, 400);
      context.textAlign = 'right';
      context.font = `800 44px ${fontFamily}`;
      context.fillText(formatINR(payment.amount), width - 112, totalTop + 80, 450);

      context.textAlign = 'center';
      context.fillStyle = '#64748B';
      context.font = `500 22px ${fontFamily}`;
      context.fillText(`${t('receipt_voucher_sub')} ${payment.createdBy || 'Not recorded'}`, width / 2, footerTop, 820);

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(result => result ? resolve(result) : reject(new Error('Receipt image could not be created')), 'image/png');
      });
      const url = URL.createObjectURL(blob);
      const downloadLink = document.createElement('a');
      downloadLink.href = url;
      downloadLink.download = `Receipt_${String(payment.id).replace(/[^a-zA-Z0-9_-]/g, '_')}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function openPaymentReceipt(payment) {
      openModal(
        `${t('receipt_title')} — ${payment.id}`,
        `${payment.receiptImageSavedAt ? '' : `<div class="validation-box is-info" style="margin-bottom:12px;">${t('receipt_save_optional')}</div>`}${renderPaymentReceipt(payment)}`,
        `
          <button type="button" class="btn btn-secondary" id="closeReceipt">${t('btn_close_receipt')}</button>
          <button type="button" class="btn btn-primary" id="saveReceiptImageBtn">${icon('download')} ${t('btn_save_receipt_image')}</button>
        `
      );
      const closeButton = document.getElementById('closeReceipt');
      closeButton.addEventListener('click', closeModal);
      const saveButton = document.getElementById('saveReceiptImageBtn');
      saveButton.addEventListener('click', async () => {
        saveButton.disabled = true;
        try {
          await downloadPaymentReceiptImage(payment);
          payment.receiptImageSavedAt = new Date().toISOString();
          saveState();
          const historyReceiptButton = [...document.querySelectorAll('[data-receipt-id]')]
            .find(button => button.getAttribute('data-receipt-id') === payment.id);
          const receiptStatus = historyReceiptButton
            ? historyReceiptButton.closest('.payment-history-item')?.querySelector('.payment-history-meta .badge')
            : null;
          if (receiptStatus) {
            receiptStatus.className = 'badge badge-success';
            receiptStatus.textContent = t('receipt_saved_status');
          }
          closeModal();
          showToast(t('receipt_saved'));
        } catch (error) {
          console.error('Failed to save payment receipt image.', error);
          showToast(t('receipt_save_failed'));
        } finally {
          if (saveButton.isConnected) saveButton.disabled = false;
        }
      });
    }

    /* ==========================================================================
       6. ALL 9 APPLICATION VIEWS
       ========================================================================== */

    /* --- A. DASHBOARD --- */
    function renderDashboardView() {
      const activeWorkers = state.workers.filter(w => w.status === 'ACTIVE');
      const today = state.selectedAttendanceDate;
      let presentToday = 0;
      let absentToday = 0;
      let halfToday = 0;
      let holidayToday = 0;
      let unmarkedToday = 0;

      activeWorkers.forEach(w => {
        const st = state.attendance[`${today}_${w.id}`];
        if (st === 'ABSENT') absentToday++;
        else if (st === 'PRESENT') presentToday++;
        else if (st === 'HALF_DAY') halfToday++;
        else if (st === 'HOLIDAY') holidayToday++;
        else unmarkedToday++;
      });

      const currentMonthKey = today.slice(0, 7);
      const currentMonthPeriods = state.salaryPeriods.filter(p => p.month === currentMonthKey);
      const earnedMonth = currentMonthPeriods.reduce((s, p) => s + p.earned + (p.bonus || 0), 0);
      const advMonth = state.advances.reduce((s, a) => s + a.amount, 0);
      const paidTotal = state.payments.reduce((s, p) => s + p.amount, 0);

      let totalPayableDue = 0;
      let totalAdvanceRecovery = 0;
      state.workers.forEach(w => {
        const fin = getWorkerFinancials(w.id);
        if (fin.netBalance > 0) totalPayableDue += fin.netBalance;
        if (fin.netBalance < 0) totalAdvanceRecovery += Math.abs(fin.netBalance);
      });

      const kpis = [
        { label: t('kpi_total_workers'), value: state.workers.length, meta: `${activeWorkers.length} ${t('meta_active')}`, icon: 'users' },
        { label: t('kpi_active_workers'), value: activeWorkers.length, meta: `${state.workers.length - activeWorkers.length} ${t('meta_archived')}`, icon: 'user-check' },
        { label: t('kpi_present_today'), value: presentToday, meta: t('meta_half_days'), icon: 'check-circle' },
        { label: t('kpi_absent_today'), value: absentToday, meta: t('meta_zero_wage'), icon: 'user-x' },
        { label: t('kpi_earned_month'), value: formatINR(earnedMonth), meta: t('meta_att_based'), icon: 'trending-up' },

        { label: t('kpi_sal_paid'), value: formatINR(paidTotal), meta: t('meta_disbursed'), icon: 'indian-rupee' },

      ];

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">${t('dash_title')}</h1>
            <p class="page-subtitle">${formatDateIN(today)} · ${t('dash_sub_suffix')}</p>
          </div>
        </div>

        <section class="quick-actions dashboard-quick-actions">
          <button type="button" class="btn btn-secondary" data-route="attendance">${icon('calendar-check')} ${t('btn_mark_att')}</button>
          <button type="button" class="btn btn-secondary" data-route="advances">${icon('wallet')} ${t('btn_give_adv')}</button>
          <button type="button" class="btn btn-secondary" data-route="payments">${icon('indian-rupee')} ${t('btn_pay_sal')}</button>
          <button type="button" class="btn btn-secondary" data-route="reports">${icon('bar-chart-3')} ${t('btn_reports')}</button>
        </section>

        <section class="kpi-grid dashboard-kpis">
          ${kpis.map((k, index) => {
            const tones = ['blue', 'green', 'teal', 'red', 'violet', 'amber', 'green', 'rose'];
            return `
            <div class="card kpi-card kpi-${tones[index]}">
              <div class="kpi-top">
                <span class="kpi-label">${k.label}</span>
                <span class="kpi-icon">${icon(k.icon)}</span>
              </div>
              <div class="kpi-value">${k.value}</div>
              <div class="kpi-meta">${k.meta}</div>
            </div>
          `;
          }).join('')}
        </section>

        <section class="today-attendance-grid">
          <article class="card today-attendance-card">
            <div class="card-header">
              <h2 class="card-title">${t('today_att_title')}</h2>
              <span class="badge badge-info">${formatDateIN(today)}</span>
            </div>
            <div class="card-body attendance-summary">
              <div class="attendance-row"><span>${t('active_workforce')}</span><strong>${activeWorkers.length}</strong></div>
              <div class="attendance-row"><span>${t('st_present')}</span><strong style="color:var(--success);">${presentToday}</strong></div>
              <div class="attendance-row"><span>${t('st_half')}</span><strong style="color:var(--warning);">${halfToday}</strong></div>
              <div class="attendance-row"><span>${t('absent_label')}</span><strong style="color:var(--danger);">${absentToday}</strong></div>
              <div class="attendance-row"><span>${t('st_holiday')}</span><strong style="color:var(--accent-primary);">${holidayToday}</strong></div>
              <div class="attendance-row"><span>${'Not Marked'}</span><strong>${unmarkedToday}</strong></div>
            </div>
          </article>
        </section>

        <section class="grid-2 dashboard-detail-grid">
          <article class="card dashboard-detail-card">
            <div class="card-header">
              <h2 class="card-title">${t('recent_tx')}</h2>
              <button type="button" class="badge badge-info" data-route="payments">${t('all_payments')}</button>
            </div>
            <div class="card-body">
              ${state.payments.slice(0, 4).map(p => {
                const w = getWorker(p.workerId);
                const displayName = getWorkerDisplayName(w);
                const initials = displayName.trim().charAt(0).toUpperCase() || 'W';
                return `
                  <div class="transaction-row">
                    <div class="transaction-person">
                      <span class="transaction-avatar">${initials}</span>
                      <div style="min-width:0;">
                        <strong class="transaction-name">${displayName} (${w.id})</strong>
                        <div class="transaction-meta">${formatDateIN(p.date)} · ${p.mode === 'Cash' ? t('mode_cash') : t('mode_upi')} · ${'Recorded by'}: ${escapeReceiptText(p.createdBy || 'Not recorded')}</div>
                      </div>
                    </div>
                    <strong class="transaction-amount">${formatINR(p.amount)}</strong>
                  </div>
                `;
              }).join('')}
            </div>
          </article>

          <article class="card dashboard-detail-card">
            <div class="card-header">
              <h2 class="card-title">${t('recent_act')}</h2>
            </div>
            <div class="card-body">
              ${state.activityLogs.slice(0, 5).map(log => `
                <div class="activity-row">
                  <span class="badge badge-neutral">${log.time}</span>
                  <span>${log.actor ? `<strong>${'By'}: ${escapeReceiptText(log.actor)} · </strong>` : ''}${log.text}</span>
                </div>
              `).join('')}
            </div>
          </article>
        </section>
      `;
    }

    /* --- B. WORKERS DIRECTORY --- */
    function renderWorkersView() {
      const q = state.searchQuery.toLowerCase();
      const filtered = state.workers.filter(w => {
        const statusOk = state.workerFilter === 'ALL' || w.status === state.workerFilter;
        const queryOk = !q || w.name.toLowerCase().includes(q) || w.id.toLowerCase().includes(q) || w.mobile.includes(q);
        return statusOk && queryOk;
      });

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">${t('workers_title')} (${state.workers.length})</h1>
            <p class="page-subtitle">${t('workers_sub')}</p>
          </div>
          <div class="worker-toolbar">
            <div class="worker-search-wrap">
              <span class="worker-search-icon">${icon('search')}</span>
              <input type="search" id="mobileWorkerSearch" class="form-control" placeholder="${t('search_placeholder')}" value="${state.searchQuery}" />
            </div>
            <div class="worker-toolbar-actions">
              <select id="workerStatusFilter" class="form-control worker-status-filter">
                <option value="ALL" ${state.workerFilter === 'ALL' ? 'selected' : ''}>${t('filter_all')}</option>
                <option value="ACTIVE" ${state.workerFilter === 'ACTIVE' ? 'selected' : ''}>${t('filter_active')}</option>
                <option value="ARCHIVED" ${state.workerFilter === 'ARCHIVED' ? 'selected' : ''}>${t('filter_archived')}</option>
              </select>
              <button type="button" class="btn btn-primary worker-add-btn" data-action="open-add-worker">${icon('user-plus')} ${t('btn_add_worker')}</button>
            </div>
          </div>
        </div>

        <!-- Premium Worker Cards -->
        <div class="premium-worker-grid">
          ${filtered.length ? filtered.map(w => {
            const fin = getWorkerFinancials(w.id);
            const balanceTone = fin.netBalance < 0 ? 'warning' : (fin.netBalance > 0 ? 'danger' : 'success');
            const balanceLabel = fin.netBalance < 0 ? t('profile_adv_deficit') : (fin.netBalance > 0 ? t('profile_payable_due') : t('st_settled'));
            const initials = getWorkerDisplayName(w).split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();
            return `
              <article class="premium-worker-card">
                <div class="premium-worker-top">
                  <div class="premium-avatar">${initials}</div>
                  <div class="premium-worker-name">
                    <button type="button" data-open-profile="${w.id}">${getWorkerDisplayName(w)}</button>
                    <span>${w.notes || t('lbl_trade_notes')}</span>
                  </div>
                  <span class="premium-status ${w.status === 'ACTIVE' ? 'is-active' : ''}">${w.status === 'ACTIVE' ? t('meta_active') : t('meta_archived')}</span>
                </div>
                <div class="premium-worker-meta">
                  <div><span>${t('th_id')}</span><strong>${w.id}</strong></div>
                  <div><span>${t('th_mobile')}</span><strong>${w.mobile}</strong></div>
                  <div><span>${t('th_daily_wage')}</span><strong>${formatINR(w.dailyWage)}</strong></div>
                </div>
                <div class="premium-worker-balance ${balanceTone}">
                  <div><span>${balanceLabel}</span><strong>${formatSignedINR(fin.netBalance)}</strong></div>
                </div>
                <div class="premium-worker-actions">
                  <button type="button" class="btn btn-sm btn-secondary" data-open-profile="${w.id}">${icon('user')} ${t('btn_profile')}</button>
                  <button type="button" class="btn btn-sm ${w.status === 'ACTIVE' ? 'btn-danger' : 'btn-secondary'}" data-toggle-archive="${w.id}">
                    ${icon(w.status === 'ACTIVE' ? 'user-x' : 'user-check')} ${w.status === 'ACTIVE' ? t('btn_archive') : t('btn_restore')}
                  </button>
                </div>
              </article>
            `;
          }).join('') : `
            <div class="card worker-empty-state">
              <span class="worker-empty-icon" aria-hidden="true">${icon(state.workers.length ? 'search' : 'users')}</span>
              <div class="worker-empty-copy">
                <strong>${state.workers.length ? t('workers_filter_empty_title') : t('workers_empty_title')}</strong>
                ${state.workers.length ? '' : `<p>${t('workers_empty_hint')}</p>`}
              </div>
              ${state.workers.length ? '' : `<button type="button" class="btn btn-primary" data-action="open-add-worker">${icon('user-plus')} ${t('btn_add_worker')}</button>`}
            </div>
          `}
        </div>

      `;
    }

    /* --- C. INDIVIDUAL WORKER PROFILE --- */
    function renderWorkerProfileView() {
      const w = getWorker(state.selectedWorkerId);
      const fin = getWorkerFinancials(w.id);

      const hasAdvanceHistory = state.advances.some(entry => entry.workerId === w.id);
      const todayISO = getLocalDateISO();
      const balanceTone = fin.netBalance < 0 ? 'var(--warning)' : (fin.netBalance > 0 ? 'var(--danger)' : 'var(--success)');
      const initials = getWorkerDisplayName(w).split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();
      const currentMonthKey = todayISO.slice(0, 7);
      const requestedProfileMonth = state.selectedProfileMonth || state.selectedSalaryMonth || currentMonthKey;
      const profileMonth = requestedProfileMonth > currentMonthKey ? currentMonthKey : requestedProfileMonth;
      state.selectedProfileMonth = profileMonth;
      const period = state.salaryPeriods.find(p => p.workerId === w.id && p.month === profileMonth);
      const periodRow = fin.breakdown.find(p => p.month === profileMonth);
      const monthEarned = period ? period.earned + (period.bonus || 0) : 0;
      const monthAdvances = period ? period.advances : 0;
      const monthPaid = period ? period.paid : 0;
      const monthBalance = monthEarned - monthAdvances - (period ? (period.deductions || 0) : 0) - monthPaid;
      const monthBalanceTone = monthBalance < 0 ? 'var(--warning)' : (monthBalance > 0 ? 'var(--danger)' : 'var(--success)');
      const monthLabel = period
        ? period.monthLabel
        : (new Date(profileMonth + '-01T00:00:00').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }));

      return `
        <div class="page-header worker-profile-page-header">
          <div class="worker-profile-page-header-top">
            <button type="button" class="btn btn-sm btn-secondary" data-back-route="workers">
              ${icon('arrow-left')} ${t('btn_back_workers')}
            </button>
            <button type="button" class="btn btn-sm btn-secondary worker-profile-edit-btn" data-edit-worker="${w.id}" aria-label="${t('btn_edit')}" title="${t('btn_edit')}">
              ${icon('edit')}
            </button>
          </div>
          <h1 class="page-title worker-profile-page-header-title">${'Worker Profile'} <span class="badge badge-info">${w.id}</span></h1>
        </div>

        <section class="worker-profile-hero">
          <div class="worker-profile-main">
            <div class="worker-profile-avatar">${initials}</div>
            <div class="worker-profile-identity">
              <div class="worker-profile-name-row">
                <h2>${getWorkerDisplayName(w)}</h2>
                <span class="premium-status ${w.status === 'ACTIVE' ? 'is-active' : ''}">${w.status === 'ACTIVE' ? t('meta_active') : t('meta_archived')}</span>
              </div>
              <span>${w.notes || ('No work details added')}</span>
            </div>
          </div>
          <div class="worker-profile-actions">
            <button type="button" class="btn btn-secondary" data-profile-advance-route="${w.id}" ${w.status !== 'ACTIVE' ? 'disabled title="' + 'Cannot give an advance to an archived worker.' + '"' : ''}>${icon('wallet')} ${'Give Advance'}</button>
            <button type="button" class="btn btn-primary" data-route="month-payment" ${w.status !== 'ACTIVE' ? 'disabled' : ''}>${icon('indian-rupee')} ${'Pay Salary'}</button>
            <button type="button" class="btn btn-secondary" data-profile-salary-history="${w.id}">${icon('history')} ${'Salary History'}</button>
          </div>
          <div class="worker-profile-details">
            <div><span>${t('th_mobile')}</span><strong>${w.mobile}</strong></div>
            <div><span>${t('th_joined')}</span><strong>${formatDateIN(w.joiningDate)}</strong></div>
            <div><span>${t('th_daily_wage')}</span><strong>${formatINR(w.dailyWage)}</strong></div>
            <div><span>${'Current Balance'}</span><strong style="color:${balanceTone};">${formatSignedINR(fin.netBalance)}</strong></div>
          </div>
        </section>

        <section class="profile-period-bar">
          <label class="profile-month-picker">
            <span>${'Choose Month'}</span>
            <input type="month" id="profileMonthSelect" value="${profileMonth}" min="${w.joiningDate.slice(0, 7)}" max="${currentMonthKey}" />
          </label>
          <div class="profile-live-pill">
            <span>${icon('calendar-check')}</span>
            <div>
              <small>${'Selected Month Data'}</small>
              <strong>${monthLabel}</strong>
            </div>
          </div>
        </section>

        <section class="kpi-grid">
          <div class="card kpi-card profile-kpi-card profile-kpi-earned"><div class="kpi-top"><span class="kpi-label">${'Salary Earned'}</span><span class="kpi-icon">${icon('trending-up')}</span></div><div class="kpi-value">${formatINR(monthEarned)}</div></div>
          <div class="card kpi-card profile-kpi-card profile-kpi-advance ${hasAdvanceHistory ? '' : 'is-disabled'}" ${hasAdvanceHistory ? `role="button" tabindex="0" data-profile-advance-history="${w.id}" style="cursor:pointer;" aria-label="${'Open full advance history'}"` : 'aria-disabled="true"'}><div class="kpi-top"><span class="kpi-label">${'Advance Given'}</span><span class="kpi-icon">${icon('wallet')}</span></div><div class="kpi-value" style="color:var(--warning);">${formatINR(monthAdvances)}</div></div>
          <div class="card kpi-card profile-kpi-card profile-kpi-paid"><div class="kpi-top"><span class="kpi-label">${'Salary Paid'}</span><span class="kpi-icon">${icon('indian-rupee')}</span></div><div class="kpi-value" style="color:var(--success);">${formatINR(monthPaid)}</div></div>
          <div class="card kpi-card profile-kpi-card profile-kpi-balance"><div class="kpi-top"><span class="kpi-label">${'Month Balance'}</span><span class="kpi-icon">${icon('alert-circle')}</span></div><div class="kpi-value" style="color:${monthBalanceTone};">${formatSignedINR(monthBalance)}</div></div>
        </section>


      `;
    }

    /* --- C2. SELECTED-MONTH SALARY PAYMENT PAGE --- */
    function renderMonthPaymentView() {
      const w = getWorker(state.selectedWorkerId);
      const fin = getWorkerFinancials(w.id);

      const today = getLocalDateISO();
      const currentMonthKey = today.slice(0, 7);
      const requestedMonth = monthPaymentSelection.workerId === w.id ? monthPaymentSelection.month : null;
      const monthKey = requestedMonth &&
        requestedMonth >= w.joiningDate.slice(0, 7) &&
        requestedMonth <= currentMonthKey
        ? requestedMonth
        : currentMonthKey;
      monthPaymentSelection = { workerId: w.id, month: monthKey };
      const row = fin.breakdown.find(m => m.month === monthKey);
      const unpaidMonthRows = fin.breakdown
        .map(period => ({
          month: period.month,
          title: getPeriodTitle(period),
          amount: period.gross - (period.advances || 0) - (period.deductions || 0) - (period.paid || 0)
        }))
        .filter(period => period.month < currentMonthKey && period.amount > 0)
        .sort((a, b) => b.month.localeCompare(a.month));
      const gross = row ? row.gross : 0;
      const advances = row ? row.advances : 0;
      const paid = row ? row.paid : 0;
      const pending = row ? Math.max(0, gross - advances - (row.deductions || 0) - paid) : 0;
      const monthLabel = row ? getPeriodTitle(row) : monthKey;
      const att = getWorkerMonthlyAttendance(w.id, monthKey);
      const monthBalance = gross - advances - paid;
      const maxDate = monthKey === currentMonthKey
        ? today
        : `${monthKey}-${new Date(Number(monthKey.slice(0, 4)), Number(monthKey.slice(5, 7)), 0).getDate()}`;
      const halfAmount = Math.floor(pending / 2);

      return `
        <div class="page-header">
          <div>
            <button type="button" class="btn btn-sm btn-secondary" data-back-route="profile" style="margin-bottom:8px;">
              ${icon('arrow-left')} ${'Back to Profile'}
            </button>
            <h1 class="page-title">${'Monthly Salary Payment'} <span class="badge badge-info">${w.id}</span></h1>
            <p class="page-subtitle worker-name-pill"><strong>${getWorkerDisplayName(w)}</strong></p>
          </div>
        </div>

        <section class="profile-period-bar">
          <label class="profile-month-picker">
            <span>${'Choose Month'}</span>
            <input type="month" id="monthPaymentMonthSelect" value="${monthKey}" min="${w.joiningDate.slice(0, 7)}" max="${currentMonthKey}" />
          </label>
          <div class="profile-live-pill">
            <span>${icon('calendar-check')}</span>
            <div><small>${'Selected Month'}</small><strong>${monthLabel}</strong></div>
          </div>
          ${unpaidMonthRows.length ? `
            <div class="profile-unpaid-months" aria-label="${'Unpaid monthly salary'}">
              <div class="profile-unpaid-months-title">${'Unpaid month balances'}</div>
              ${unpaidMonthRows.map(period => `
                <div class="profile-unpaid-month-row">
                  <div class="profile-unpaid-month-info">
                    <span>${period.title}</span>
                    <strong>${formatINR(period.amount)}</strong>
                  </div>
                  <button type="button" class="profile-unpaid-month-pay" data-pay-unpaid-month="${period.month}">
                    ${'Pay'}
                  </button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </section>

        <section class="month-payment-layout">
          <div class="card month-payment-summary-card">
            <div class="card-header">
              <div>
                <h2 class="card-title">${monthLabel}</h2>
                <p class="page-subtitle month-payment-worker-subtitle">
                  <span>${'Salary for:'}</span>
                  <strong>${getWorkerDisplayName(w)}</strong>
                </p>
              </div>
              <span class="badge ${pending > 0 ? 'badge-danger' : 'badge-success'}">${pending > 0 ? ('Salary Due') : ('Settled')}</span>
            </div>
            <div class="card-body">
              <div class="month-payment-summary">
                <div><span>${'Salary Earned'}</span><strong>${formatINR(gross)}</strong></div>
                <div><span>${'Advance Deducted'}</span><strong>${formatINR(advances)}</strong></div>
                <div><span>${'Already Paid'}</span><strong>${formatINR(paid)}</strong></div>
              </div>
              <div class="month-attendance-heading">
                <span>${'Monthly Attendance'}</span>
                <span>${monthLabel}</span>
              </div>
              <div class="month-attendance-strip">
                <div><span>${'Present'}</span><strong>${att.present}</strong></div>
                <div><span>${'Half Day'}</span><strong>${att.half}</strong></div>
                <div><span>${'Absent'}</span><strong>${att.absent}</strong></div>
                <div><span>${'Holiday'}</span><strong>${att.holiday}</strong></div>
              </div>
              <div class="month-payment-hero ${pending <= 0 ? 'is-settled' : ''}">
                <div class="month-payment-hero-copy">
                  <span>${'Pending Amount'}</span>
                  <small>${pending > 0 ? ('Payment remains due') : ('This month is settled')}</small>
                </div>
                <div class="month-payment-hero-amount">
                  <strong>${formatINR(pending)}</strong>
                </div>
              </div>
            </div>
          </div>

          <div class="card month-payment-form-card">
            <div class="card-header"><h2 class="card-title">${'Salary Payment'}</h2></div>
            <form class="card-body" id="monthPaymentForm">
              <div class="form-grid">
                <div class="form-group full">
                  <label class="form-label">${t('lbl_pay_amt')}</label>
                  ${pending > 0 ? `
                    <div class="month-pay-quick">
                      <button type="button" class="btn btn-sm btn-secondary" id="monthPayFull">Full ${formatINR(pending)}</button>
                      ${halfAmount > 0 ? `<button type="button" class="btn btn-sm btn-secondary" id="monthPayHalf">Half ${formatINR(halfAmount)}</button>` : ''}
                    </div>
                  ` : ''}
                  <div class="month-amount-shell">
                    <span class="month-amount-currency">₹</span>
                    <input type="number" class="form-control" id="monthPaymentAmount" name="amount" min="1" max="${pending}" step="1" value="${pending > 0 ? pending : ''}" placeholder="${'Enter salary amount'}" ${pending <= 0 ? 'disabled' : ''} required />
                  </div>
                  <div class="month-pay-summary-box" id="monthPaySummaryBox">
                    <div><span>${'Total Pending'}</span><strong>${formatINR(pending)}</strong></div>
                    <div class="remaining"><span>${'Remaining'}</span><strong id="monthPayRemaining">${formatINR(pending > 0 ? 0 : pending)}</strong></div>
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_date')}</label>
                  <input type="date" class="form-control" name="date" min="${monthKey}-01" max="${maxDate}" value="${monthKey === currentMonthKey ? today : maxDate}" ${pending <= 0 ? 'disabled' : ''} required />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_pay_mode')}</label>
                  <select class="form-control" id="monthPaymentMode" name="mode" ${pending <= 0 ? 'disabled' : ''}>
                    <option value="Cash">${t('mode_cash')}</option>
                    <option value="UPI">${t('mode_upi')}</option>
                  </select>
                </div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%;margin-top:16px;" ${pending <= 0 ? 'disabled' : ''}>${'Confirm Salary Payment'}</button>
              <div class="payment-processing" id="monthPaymentFormProcessing" hidden role="status" aria-live="polite">
                <span id="monthPaymentFormProcessingText"></span>
                <div class="payment-processing-track" role="progressbar" aria-label="${'Payment save progress'}">
                  <span class="payment-processing-fill"></span>
                </div>
              </div>
            </form>
          </div>
        </section>
      `;
    }

    function renderAdvanceHistoryView() {
      const w = getWorker(state.selectedWorkerId);

      const historyBackRoute = state.advanceHistoryReturnRoute === 'advances' ? 'advances' : 'profile';
      const historyBackLabel = historyBackRoute === 'advances'
        ? 'Back to Advance Form'
        : 'Back to Profile';
      const currentMonth = new Date().toISOString().slice(0, 7);
      const minimumMonth = w.joiningDate.slice(0, 7);
      const requestedMonth = state.selectedAdvanceHistoryWorkerId === w.id
        ? state.selectedAdvanceHistoryMonth
        : state.selectedProfileMonth;
      const monthKey = !requestedMonth || requestedMonth > currentMonth
        ? currentMonth
        : (requestedMonth < minimumMonth ? minimumMonth : requestedMonth);
      const monthLabel = new Date(`${monthKey}-01T00:00:00`).toLocaleDateString(
        'en-IN',
        { month: 'long', year: 'numeric' }
      );
      state.selectedAdvanceHistoryWorkerId = w.id;
      state.selectedAdvanceHistoryMonth = monthKey;

      const entries = state.advances
        .filter(entry => entry.workerId === w.id && entry.date.slice(0, 7) === monthKey)
        .sort((a, b) => b.date.localeCompare(a.date));
      const total = entries.reduce((sum, entry) => sum + Number(entry.amount || 0), 0);
      const rows = entries.length
        ? entries.map(entry => `
            <article class="worker-history-row">
              <div class="worker-history-icon">${icon('wallet')}</div>
              <div class="worker-history-main">
                <strong>${'Advance'}</strong>
                <span>${formatDateIN(entry.date)} · ${entry.reason || (entry.mode === 'UPI' ? 'UPI' : t('mode_cash'))}</span>
                <span>${'Recorded by'}: ${escapeReceiptText(entry.createdBy || 'Not recorded')}</span>
              </div>
              <div class="worker-history-meta">
                <strong>${formatINR(entry.amount)}</strong>
                <span>${entry.mode === 'UPI' ? (entry.ref || 'UPI') : t('mode_cash')}</span>
              </div>
            </article>
          `).join('')
        : `<div class="validation-box is-info">${'No advances recorded for this worker in this month.'}</div>`;

      return `
        <div class="page-header advance-history-page-header">
          <div>
            <button type="button" class="btn btn-sm btn-secondary" data-back-route="${historyBackRoute}" style="margin-bottom:8px;">
              ${icon('arrow-left')} ${historyBackLabel}
            </button>
            <h1 class="page-title">${'Advance History'} <span class="badge badge-info">${w.id}</span></h1>
            <p class="page-subtitle worker-name-pill"><strong>${getWorkerDisplayName(w)}</strong></p>
          </div>
          <button type="button" class="btn btn-secondary" id="exportAdvanceHistoryCsvBtn">
            ${icon('download')} ${'Export All History CSV'}
          </button>
        </div>

        <section class="profile-period-bar">
          <label class="profile-month-picker">
            <span>${'Choose Month'}</span>
            <input type="month" id="advanceHistoryMonthSelect" value="${monthKey}" min="${minimumMonth}" max="${currentMonth}" />
          </label>
          <div class="profile-live-pill">
            <span>${icon('calendar-check')}</span>
            <div><small>${'Selected Month'}</small><strong>${monthLabel}</strong></div>
          </div>
        </section>

        <section class="card advance-history-page">
          <div class="card-header">
            <div>
              <h2 class="card-title">${monthLabel}</h2>
              <p class="page-subtitle">${'Advances for selected month'}</p>
            </div>
            <div class="advance-history-card-actions">
              <button type="button" class="btn btn-sm btn-secondary" id="exportSelectedAdvanceHistoryCsvBtn" ${entries.length === 0 ? 'disabled' : ''}>
                ${icon('download')} ${'Month CSV'}
              </button>
            </div>
          </div>
          <div class="card-body">
            <div class="worker-history-summary">
              <div class="worker-history-stat worker-history-stat-total"><span>${'Month Total'}</span><strong>${formatINR(total)}</strong></div>
              <div class="worker-history-stat worker-history-stat-count"><span>${'Entries'}</span><strong>${entries.length}</strong></div>
            </div>
            <div class="worker-history-list">${rows}</div>
          </div>
        </section>
      `;
    }

    function getPaymentAllocationAmountForMonth(payment, monthKey, period) {
      const allocations = Array.isArray(payment.allocations) ? payment.allocations : [];
      const monthLabels = period
        ? [period.monthLabel, getMonthLabel(monthKey)].filter(Boolean)
        : [];
      const matches = allocations.filter(allocation =>
        allocation.month === monthKey ||
        monthLabels.includes(allocation.monthLabel) ||
false
      );
      if (matches.length) {
        return matches.reduce((sum, allocation) => sum + Number(allocation.amount || 0), 0);
      }
      if ((!period || allocations.length === 0) && String(payment.date || '').slice(0, 7) === monthKey) {
        return Number(payment.amount || 0);
      }
      return 0;
    }

    function getWorkerSalaryHistoryPayments(workerId, monthKey = null) {
      const period = monthKey
        ? state.salaryPeriods.find(entry => entry.workerId === workerId && entry.month === monthKey) || null
        : null;
      return state.payments
        .filter(payment => payment.workerId === workerId)
        .map(payment => ({
          payment,
          allocatedAmount: monthKey
            ? getPaymentAllocationAmountForMonth(payment, monthKey, period)
            : Number(payment.amount || 0)
        }))
        .filter(entry => !monthKey || entry.allocatedAmount > 0)
        .sort((a, b) => getPaymentTimestamp(b.payment) - getPaymentTimestamp(a.payment));
    }

    function renderSalaryHistoryView() {
      const w = getWorker(state.selectedWorkerId);

      const currentMonth = new Date().toISOString().slice(0, 7);
      const minimumMonth = w.joiningDate.slice(0, 7);
      const requestedMonth = state.selectedSalaryHistoryWorkerId === w.id
        ? state.selectedSalaryHistoryMonth
        : state.selectedProfileMonth;
      const monthKey = !requestedMonth || requestedMonth > currentMonth
        ? currentMonth
        : (requestedMonth < minimumMonth ? minimumMonth : requestedMonth);
      state.selectedSalaryHistoryWorkerId = w.id;
      state.selectedSalaryHistoryMonth = monthKey;

      const financials = getWorkerFinancials(w.id);
      const period = financials.breakdown.find(entry => entry.month === monthKey) || null;
      const monthLabel = period
        ? getPeriodTitle(period)
        : new Date(`${monthKey}-01T00:00:00`).toLocaleDateString(
          'en-IN',
          { month: 'long', year: 'numeric' }
        );
      const monthPayments = getWorkerSalaryHistoryPayments(w.id, monthKey);
      const paymentRows = monthPayments.length
        ? monthPayments.map(({ payment, allocatedAmount }) => `
            <article class="payment-history-item salary-receipt-item">
              <div class="payment-history-main">
                <div class="payment-history-top">
                  <div class="salary-receipt-id">
                    <span>${'Receipt ID'}</span>
                    <strong>${escapeReceiptText(payment.id)}</strong>
                  </div>
                  <div class="salary-receipt-amount">
                    <span>${'Paid'}</span>
                    <strong class="payment-history-amount">${formatINR(payment.amount)}</strong>
                  </div>
                </div>
                <div class="payment-history-meta salary-receipt-meta">
                  <span class="salary-receipt-detail"><span>${t('lbl_date')}</span><strong>${formatDateIN(payment.date)}</strong></span>
                  <span class="salary-receipt-detail"><span>${t('lbl_time')}</span><strong>${formatPaymentTime(payment)}</strong></span>
                  <span class="salary-receipt-detail"><span>${'Payment mode'}</span><strong>${payment.mode === 'Cash' ? t('mode_cash') : t('mode_upi')}</strong></span>
                  <span class="salary-receipt-detail"><span>${'Recorded by'}</span><strong>${escapeReceiptText(payment.createdBy || 'Not recorded')}</strong></span>
                  <span class="salary-receipt-detail"><span>${'Allocated this month'}</span><strong>${formatINR(allocatedAmount)}</strong></span>
                  ${payment.upiRef ? `<span class="salary-receipt-detail"><span>${t('lbl_ref_opt')}</span><strong>${escapeReceiptText(payment.upiRef)}</strong></span>` : ''}
                  ${payment.receiptImageSavedAt
                    ? `<span class="badge badge-success salary-receipt-status">${t('receipt_saved_status')}</span>`
                    : ''}
                </div>
              </div>
              <button type="button" class="btn btn-secondary salary-receipt-action" data-receipt-id="${escapeReceiptText(payment.id)}">
                ${icon('book-open')} ${t('btn_receipt')}
              </button>
            </article>
          `).join('')
        : `<div class="validation-box is-info">${'No salary payments recorded for this month.'}</div>`;

      return `
        <div class="page-header advance-history-page-header">
          <div>
            <button type="button" class="btn btn-sm btn-secondary" data-back-route="profile" style="margin-bottom:8px;">
              ${icon('arrow-left')} ${'Back to Profile'}
            </button>
            <h1 class="page-title">${'Salary History'} <span class="badge badge-info">${w.id}</span></h1>
            <p class="page-subtitle worker-name-pill">
              <strong>${getWorkerDisplayName(w)}</strong>
            </p>
          </div>
          <button type="button" class="btn btn-secondary" id="exportSalaryHistoryCsvBtn">
            ${icon('download')} ${'Export All History CSV'}
          </button>
        </div>

        <section class="profile-period-bar">
          <label class="profile-month-picker">
            <span>${'Choose Month'}</span>
            <input type="month" id="salaryHistoryMonthSelect" value="${monthKey}" min="${minimumMonth}" max="${currentMonth}" />
          </label>
          <div class="profile-live-pill">
            <span>${icon('calendar-check')}</span>
            <div><small>${'Selected Month'}</small><strong>${monthLabel}</strong></div>
          </div>
        </section>

        <section class="card salary-history-receipts advance-history-page">
          <div class="card-header">
            <div>
              <h2 class="card-title">${monthLabel}</h2>
              <p class="page-subtitle">${'Salary payments for selected month'}</p>
            </div>
            <div class="advance-history-card-actions">
              <button type="button" class="btn btn-sm btn-secondary" id="exportSelectedSalaryHistoryCsvBtn" ${monthPayments.length === 0 ? 'disabled' : ''}>
                ${icon('download')} ${'Month CSV'}
              </button>
            </div>
          </div>
          <div class="card-body">
            <div class="payment-history-list">${paymentRows}</div>
          </div>
        </section>
      `;
    }

    function escapeCsvField(value) {
      const text = String(value ?? '');
      const safeText = /^[\s]*[=+\-@]/.test(text) ? `'${text}` : text;
      return `"${safeText.replace(/"/g, '""')}"`;
    }

    function downloadWorkerAdvanceHistoryCsv(workerId, monthKey = null) {
      const worker = getWorker(workerId);
      const entries = state.advances
        .filter(entry => entry.workerId === workerId && (!monthKey || entry.date.slice(0, 7) === monthKey))
        .sort((a, b) => b.date.localeCompare(a.date));
      const headers = ['Worker ID', 'Worker Name', 'Date', 'Amount (INR)', 'Mode', 'UPI/UTR', 'Reason', 'Recorded By'];
      const lines = [
        headers,
        ...entries.map(entry => [
          worker.id,
          getWorkerDisplayName(worker),
          entry.date,
          Number(entry.amount || 0),
          entry.mode === 'UPI' ? 'UPI' : t('mode_cash'),
          entry.ref || '',
          entry.reason || '',
          entry.createdBy || t('actor_not_recorded')
        ])
      ];
      const csv = `\uFEFF${lines.map(line => line.map(escapeCsvField).join(',')).join('\r\n')}`;
      let downloadUrl;

      try {
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = `Advance_History_${workerId}_${monthKey || 'All'}_${getLocalDateISO()}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
        showToast(t('btn_export_csv'));
      } catch (error) {
        if (downloadUrl) URL.revokeObjectURL(downloadUrl);
        console.error('Failed to export worker advance history.', error);
        showToast('Could not save the advance history CSV.');
      }
    }

    function confirmAdvanceHistoryCsvDownload(workerId, monthKey = null) {
      const worker = getWorker(workerId);
      const entries = state.advances
        .filter(entry => entry.workerId === workerId && (!monthKey || entry.date.slice(0, 7) === monthKey));
      const total = entries.reduce((sum, entry) => sum + Number(entry.amount || 0), 0);

      const scopeLabel = monthKey
        ? new Date(`${monthKey}-01T00:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
        : ('All history');

      openModal(
        'Download CSV?',
        `
          <div class="validation-box is-info advance-csv-confirmation">
            <div class="advance-csv-confirmation-identity">
              <strong>${getWorkerDisplayName(worker)} (${worker.id})</strong>
              <span>${scopeLabel}</span>
            </div>
            <div class="advance-csv-confirmation-stats">
              <div><span>${'Entries'}</span><strong>${entries.length}</strong></div>
              <div><span>${'Total amount'}</span><strong>${formatINR(total)}</strong></div>
            </div>
          </div>
        `,
        `
          <button type="button" class="btn btn-secondary" id="cancelAdvanceHistoryCsv">${'No'}</button>
          <button type="button" class="btn btn-primary" id="confirmAdvanceHistoryCsv">${'Yes, Download'}</button>
        `
      );

      document.getElementById('cancelAdvanceHistoryCsv').addEventListener('click', closeModal);
      document.getElementById('confirmAdvanceHistoryCsv').addEventListener('click', () => {
        closeModal();
        downloadWorkerAdvanceHistoryCsv(workerId, monthKey);
      });
    }

    function getSalaryPaymentAllocationLabel(payment, monthKey, allocatedAmount) {

      if (monthKey) {
        const period = state.salaryPeriods.find(entry =>
          entry.workerId === payment.workerId && entry.month === monthKey
        );
        const label = period
          ? getPeriodTitle(period)
          : new Date(`${monthKey}-01T00:00:00`).toLocaleDateString('en-IN', {
            month: 'long',
            year: 'numeric'
          });
        return `${label}: ${formatINR(allocatedAmount)}`;
      }

      const allocations = Array.isArray(payment.allocations) ? payment.allocations : [];
      if (!allocations.length) {
        const paymentMonth = String(payment.date || '').slice(0, 7);
        const label = /^\d{4}-\d{2}$/.test(paymentMonth)
          ? new Date(`${paymentMonth}-01T00:00:00`).toLocaleDateString('en-IN', {
            month: 'long',
            year: 'numeric'
          })
          : paymentMonth;
        return label ? `${label}: ${formatINR(payment.amount)}` : '';
      }

      return allocations.map(allocation => {
        const label = allocation.monthLabel || allocation.month || '';
        return `${label}: ${formatINR(allocation.amount)}`;
      }).join('; ');
    }

    function downloadWorkerSalaryHistoryCsv(workerId, monthKey = null) {
      const worker = getWorker(workerId);
      const entries = getWorkerSalaryHistoryPayments(workerId, monthKey);
      const headers = [
        'Worker ID', 'Worker Name', 'Receipt ID', 'Date', 'Time',
        'Payment Amount (INR)', monthKey ? 'Allocated This Month (INR)' : 'Allocated Amount (INR)',
        'Payment Mode', 'UPI/UTR', 'Notes', monthKey ? 'Salary Month' : 'Month-Wise Allocation',
        'Receipt Image Saved', 'Recorded By'
      ];
      const lines = [
        headers,
        ...entries.map(({ payment, allocatedAmount }) => [
          worker.id,
          getWorkerDisplayName(worker),
          payment.id,
          payment.date || '',
          formatPaymentTime(payment),
          Number(payment.amount || 0),
          Number(allocatedAmount || 0),
          payment.mode === 'UPI' ? 'UPI' : t('mode_cash'),
          payment.upiRef || '',
          payment.notes || '',
          getSalaryPaymentAllocationLabel(payment, monthKey, allocatedAmount),
          payment.receiptImageSavedAt
            ? ('Saved')
            : ('Not saved'),
          payment.createdBy || t('actor_not_recorded')
        ])
      ];
      const csv = `\uFEFF${lines.map(line => line.map(escapeCsvField).join(',')).join('\r\n')}`;
      let downloadUrl;

      try {
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = `Salary_History_${workerId}_${monthKey || 'All'}_${getLocalDateISO()}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
        showToast(t('btn_export_csv'));
      } catch (error) {
        if (downloadUrl) URL.revokeObjectURL(downloadUrl);
        console.error('Failed to export worker salary history.', error);
        showToast('Could not save salary history CSV.');
      }
    }

    function confirmSalaryHistoryCsvDownload(workerId, monthKey = null) {
      const worker = getWorker(workerId);
      const entries = getWorkerSalaryHistoryPayments(workerId, monthKey);
      const total = entries.reduce((sum, entry) => sum + entry.allocatedAmount, 0);

      const scopeLabel = monthKey
        ? new Date(`${monthKey}-01T00:00:00`).toLocaleDateString('en-IN', {
          month: 'long',
          year: 'numeric'
        })
        : ('All history');

      openModal(
        'Download CSV?',
        `
          <div class="validation-box is-info advance-csv-confirmation">
            <div class="advance-csv-confirmation-identity">
              <strong>${getWorkerDisplayName(worker)} (${worker.id})</strong>
              <span>${scopeLabel}</span>
            </div>
            <div class="advance-csv-confirmation-stats">
              <div><span>${'Payments'}</span><strong>${entries.length}</strong></div>
              <div><span>${monthKey ? ('Allocated this month') : ('Total paid')}</span><strong>${formatINR(total)}</strong></div>
            </div>
          </div>
        `,
        `
          <button type="button" class="btn btn-secondary" id="cancelSalaryHistoryCsv">${'No'}</button>
          <button type="button" class="btn btn-primary" id="confirmSalaryHistoryCsv">${'Yes, Download'}</button>
        `
      );

      document.getElementById('cancelSalaryHistoryCsv').addEventListener('click', closeModal);
      document.getElementById('confirmSalaryHistoryCsv').addEventListener('click', () => {
        closeModal();
        downloadWorkerSalaryHistoryCsv(workerId, monthKey);
      });
    }

    /* --- D. DAILY ATTENDANCE --- */
    function renderAttendanceView() {
      const todayISO = getLocalDateISO();
      const activeWorkers = state.workers.filter(w => w.status === 'ACTIVE');
      const attendanceStartDate = getAttendanceStartDate();
      const dayName = new Date(state.selectedAttendanceDate + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long' });
      const selectedMonthKey = state.selectedAttendanceDate.slice(0, 7);
      const bulkableWorkers = activeWorkers.filter(w => {
        if (state.selectedAttendanceDate < w.joiningDate) return false;
        const period = state.salaryPeriods.find(p => p.workerId === w.id && p.month === selectedMonthKey);
        return period?.locked !== true;
      });
      const isMonthLocked = activeWorkers.length > 0 && bulkableWorkers.length === 0;
      const attendanceWorkers = activeWorkers.filter(w => state.selectedAttendanceDate >= w.joiningDate);
      const markedAttendanceCount = attendanceWorkers.filter(w =>
        ['PRESENT', 'HALF_DAY', 'ABSENT', 'HOLIDAY'].includes(state.attendance[`${state.selectedAttendanceDate}_${w.id}`])
      ).length;
      const attendanceProgress = attendanceWorkers.length
        ? Math.round((markedAttendanceCount / attendanceWorkers.length) * 100)
        : 0;
      const attendanceDraftSave = state.attendanceDraftSaves[state.selectedAttendanceDate];
      const attendanceSubmission = state.attendanceSubmissions[state.selectedAttendanceDate];
      const attendanceIsSubmitted = Boolean(attendanceSubmission);
      const attendanceIsReadOnly = isAttendanceDateReadOnly(state.selectedAttendanceDate);
      const attendanceIsPastDate = state.selectedAttendanceDate < todayISO;
      const attendanceComplete = attendanceWorkers.length > 0 && markedAttendanceCount === attendanceWorkers.length;
      const dateAttendanceWorkers = state.workers.filter(worker =>
        hasAttendanceForWorker(state.selectedAttendanceDate, worker.id)
      );
      const attendanceDisplayWorkers = attendanceIsReadOnly
        ? dateAttendanceWorkers
        : activeWorkers;
      const selectedDateHasAttendance = dateAttendanceWorkers.length > 0;

      let dayBill = 0;
      attendanceDisplayWorkers.forEach(w => {
        if (state.selectedAttendanceDate < w.joiningDate) return;
        const st = state.attendance[`${state.selectedAttendanceDate}_${w.id}`];
        if (st) dayBill += getAttendanceWageForStatus(w, st);
      });

      const statusLabel = code => {
        if (code === 'PRESENT') return t('st_present');
        if (code === 'HALF_DAY') return t('st_half');
        if (code === 'ABSENT') return t('st_absent');
        return t('st_holiday');
      };

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">${t('att_title')}</h1>
            <p class="page-subtitle"><strong>${formatDateIN(state.selectedAttendanceDate)} (${dayName})</strong> · ${t('att_sub')}</p>
          </div>
          <div class="attendance-controls">
            <input type="date" id="attendanceDateInput" class="form-control" lang="en-GB" min="${attendanceStartDate}" max="${todayISO}" value="${state.selectedAttendanceDate}" />
            <button type="button" class="btn btn-primary" id="bulkPresentBtn" ${isMonthLocked || attendanceWorkers.length === 0 || attendanceIsReadOnly ? 'disabled' : ''}>${icon('check-check')} ${t('btn_all_present')}</button>
          </div>
        </div>

        ${attendanceIsPastDate ? `
        <div class="validation-box is-info attendance-date-status" role="status" aria-live="polite">
          <span>${selectedDateHasAttendance
            ? `${t('att_date_status')}: ${dateAttendanceWorkers.length} ${dateAttendanceWorkers.length === 1 ? t('att_worker_with_record') : t('att_workers_with_records')}`
            : t('att_no_attendance')}</span>
        </div>
        ` : ''}

        ${isMonthLocked ? `
          <div class="validation-box is-error" style="margin-bottom:14px;">
            ${icon('lock')}
            <span>${t('att_locked_warn')}</span>
          </div>
        ` : ''}
        ${attendanceIsReadOnly ? `
          <div class="validation-box is-info attendance-submitted-notice" role="status" aria-live="polite">
            ${icon('lock')}
            <span>${attendanceIsSubmitted
              ? `${t('att_submitted_readonly')} ${t('att_submitted_by')}: ${escapeReceiptText(attendanceSubmission.submittedBy || t('actor_not_recorded'))}`
              : t('att_past_readonly')}</span>
          </div>
        ` : ''}

        <!-- Desktop Table -->
        ${attendanceDisplayWorkers.length ? `
        <div class="card desktop-table-wrap">
          <div class="card-header">
            <span class="card-title">${attendanceIsReadOnly ? t('att_workers_with_records') : t('kpi_active_workers')} (${attendanceDisplayWorkers.length})</span>
            <span class="badge badge-info">${t('th_day_wage')}: ${formatINR(dayBill)}</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${t('th_worker')}</th>
                  <th class="num">${t('th_daily_wage')}</th>
                  <th>${t('th_mark_status')}</th>
                  <th class="num">${t('th_day_wage')}</th>
                  <th class="num">${t('th_live_bal')}</th>
                </tr>
              </thead>
              <tbody>
                ${attendanceDisplayWorkers.map(w => {
                  const beforeJoining = state.selectedAttendanceDate < w.joiningDate;
                  const attendanceKey = `${state.selectedAttendanceDate}_${w.id}`;
                  const st = state.attendance[attendanceKey] || null;
                  const markedBy = st ? state.attendanceActors[attendanceKey] : null;
                  const workerPeriod = state.salaryPeriods.find(p =>
                    p.workerId === w.id &&
                    p.month === selectedMonthKey
                  );
                  const workerLocked = beforeJoining || workerPeriod?.locked === true || attendanceIsReadOnly;
                  const wage = beforeJoining ? 0 : getAttendanceWageForStatus(w, st);
                  const fin = getWorkerFinancials(w.id);
                  const balColor = fin.netBalance < 0 ? 'var(--warning)' : (fin.netBalance > 0 ? 'var(--success)' : 'var(--text-muted)');

                  return `
                    <tr>
                      <td>
                        <strong>${getWorkerDisplayName(w)}</strong> <span class="badge badge-neutral">${w.id}</span>
                        ${beforeJoining ? `<div style="font-size:0.72rem;color:var(--danger);">${t('not_joined')}: ${formatDateIN(w.joiningDate)}</div>` : ''}
                      </td>
                      <td class="num">${formatINR(w.dailyWage)}</td>
                      <td>
                        ${beforeJoining ? `<span class="badge badge-neutral">${t('not_joined')}</span>` : `
                          <div class="att-group">
                            ${['PRESENT', 'HALF_DAY', 'ABSENT', 'HOLIDAY'].map(code => `
                              <button type="button" class="att-pill ${st === code ? 'active' : ''}" data-att-worker="${w.id}" data-status="${code}" ${workerLocked ? 'disabled' : ''}>
                                ${statusLabel(code)}
                              </button>
                            `).join('')}
                          </div>
                          ${st ? `<div class="attendance-actor-byline">${t('att_marked_by')}: ${escapeReceiptText(markedBy || t('actor_not_recorded'))}</div>` : ''}
                        `}
                      </td>
                      <td class="num">${formatINR(wage)}</td>
                      <td class="num" style="color:${balColor};">
                        ${formatSignedINR(fin.netBalance)}
                        ${fin.netBalance < 0 ? `<div style="font-size:0.68rem;">${t('recovering_adv')}</div>` : ''}
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
        ` : ''}

        <!-- Mobile Attendance Cards -->
        <div class="mobile-card-list attendance-card-list">
          ${attendanceDisplayWorkers.length === 0 && attendanceIsReadOnly ? '' : attendanceDisplayWorkers.length === 0 ? `
            <div class="card attendance-empty-state">
              <span class="worker-empty-icon" aria-hidden="true">${icon('users')}</span>
              <strong>${t('attendance_empty_title')}</strong>
              <p class="page-subtitle">${t('attendance_empty_hint')}</p>
              <button type="button" class="btn btn-primary" data-route="workers">${icon('user-plus')} ${t('btn_add_worker')}</button>
            </div>
          ` : `
          <div class="badge badge-info" style="justify-content:center;padding:8px;">
            ${t('th_day_wage')}: ${formatINR(dayBill)}
          </div>
          ${attendanceDisplayWorkers.map(w => {
            const beforeJoining = state.selectedAttendanceDate < w.joiningDate;
            const attendanceKey = `${state.selectedAttendanceDate}_${w.id}`;
            const st = state.attendance[attendanceKey] || null;
            const markedBy = st ? state.attendanceActors[attendanceKey] : null;
            const workerPeriod = state.salaryPeriods.find(p =>
              p.workerId === w.id &&
              p.month === selectedMonthKey
            );
            const workerLocked = beforeJoining || workerPeriod?.locked === true || attendanceIsReadOnly;
            const wage = beforeJoining ? 0 : getAttendanceWageForStatus(w, st);
            const fin = getWorkerFinancials(w.id);
            const balColor = fin.netBalance < 0
              ? 'var(--warning)'
              : fin.netBalance > 0 ? 'var(--success)' : 'var(--text-muted)';

            return `
              <div class="m-card attendance-worker-card">
                <div class="m-card-head attendance-worker-card-head">
                  <div class="attendance-worker-profile">
                    <div class="attendance-worker-identity">
                      <span class="badge badge-neutral">${w.id}</span>
                      <strong class="attendance-worker-name">${getWorkerDisplayName(w)}</strong>
                    </div>
                    <div class="attendance-worker-balance" style="color:${balColor};">
                      <span>${t('th_net_bal')}</span>
                      <strong>${formatSignedINR(fin.netBalance)}</strong>
                    </div>
                  </div>
                  <div class="attendance-worker-wage">
                    <span>${t('th_day_wage')}</span>
                    <strong>${formatINR(wage)}</strong>
                  </div>
                </div>
                ${beforeJoining ? `<span class="badge badge-neutral">${t('not_joined')}: ${formatDateIN(w.joiningDate)}</span>` : `
                  <div class="attendance-status-label">${t('th_mark_status')}</div>
                  <div class="att-group attendance-status-group" role="group" aria-label="${t('th_mark_status')}">
                    ${['PRESENT', 'HALF_DAY', 'ABSENT', 'HOLIDAY'].map(code => `
                      <button type="button" class="att-pill ${st === code ? 'active' : ''}" data-att-worker="${w.id}" data-status="${code}" aria-pressed="${st === code}" ${workerLocked ? 'disabled' : ''}>
                        ${st === code ? icon('check-circle') : ''}
                        ${statusLabel(code)}
                      </button>
                    `).join('')}
                  </div>
                  ${st ? `<div class="attendance-actor-byline">${t('att_marked_by')}: ${escapeReceiptText(markedBy || t('actor_not_recorded'))}</div>` : ''}
                `}
              </div>
            `;
          }).join('')}
          `}
        </div>
        ${!attendanceIsReadOnly && attendanceDisplayWorkers.length > 0 ? `
        <section class="attendance-submit-panel">
          <div class="attendance-submit-heading">
            <div>
              <strong>${t('att_progress_title')}</strong>
              <span>${markedAttendanceCount}/${attendanceWorkers.length} ${t('att_progress_marked')}</span>
            </div>
            ${attendanceSubmission
              ? `<span class="badge badge-success">${t('att_finalized')}</span>`
              : attendanceDraftSave ? `<span class="badge badge-info">${t('att_draft_saved')}</span>` : ''}
          </div>
          <div
            class="attendance-progress-track ${attendanceComplete ? 'is-complete' : ''}"
            role="progressbar"
            aria-label="${t('att_progress_title')}"
            aria-valuemin="0"
            aria-valuemax="${Math.max(1, attendanceWorkers.length)}"
            aria-valuenow="${markedAttendanceCount}"
          >
            <span class="attendance-progress-fill" style="width:${attendanceProgress}%"></span>
          </div>
          <p class="attendance-submit-hint">
            ${attendanceDraftSave
              ? `${t('att_saved_by')}: ${escapeReceiptText(attendanceDraftSave.savedBy || t('actor_not_recorded'))} · ${t('att_auto_save_note')}`
              : (attendanceComplete ? t('att_auto_save_note') : t('att_save_hint'))}
          </p>
          <button type="button" class="btn btn-primary attendance-submit-btn" id="saveAttendanceBtn" ${attendanceWorkers.length === 0 || Boolean(attendanceDraftSave) ? 'disabled' : ''}>
            ${icon('check-check')} ${attendanceDraftSave ? t('att_draft_saved') : t('btn_save_attendance')}
          </button>
        </section>
        ` : ''}
      `;
    }

    /* --- E. ADVANCE MANAGEMENT --- */
    function renderAdvancesView() {

      const today = getLocalDateISO();
      const currentMonthStart = today.slice(0, 7) + '-01';
      const showProfileBack = state.advanceReturnToProfile &&
        state.advanceReturnToProfile === state.selectedAdvanceWorkerId &&
        state.selectedWorkerId === state.selectedAdvanceWorkerId;
      const profileWorkerId = showProfileBack ? state.selectedAdvanceWorkerId : null;
      const profileWorker = profileWorkerId ? getWorker(profileWorkerId) : null;
      const advanceHistoryWorker = profileWorker ||
        state.workers.find(worker => worker.id === state.selectedAdvanceWorkerId && worker.status === 'ACTIVE') ||
        state.workers.find(worker => worker.status === 'ACTIVE');
      const advanceHistoryWorkerId = advanceHistoryWorker ? advanceHistoryWorker.id : '';
      const advanceBackRoute = showProfileBack ? 'profile' : 'workers';
      const advanceBackLabel = advanceBackRoute === 'profile'
        ? 'Back to Profile'
        : 'Back to Workers';

      return `
        <div class="page-header">
          <div>
            <button type="button" class="btn btn-sm btn-secondary" data-back-route="${advanceBackRoute}" style="margin-bottom:8px;">
              ${icon('arrow-left')} ${advanceBackLabel}
            </button>
            <h1 class="page-title">${profileWorker ? 'Give Advance' : t('adv_title')}</h1>
            <p class="page-subtitle">${profileWorker ? 'Enter the amount and payment details below.' : t('adv_sub')}</p>
          </div>
        </div>

        <section class="grid-equal advance-form-only">
          <div class="card">
            <div class="card-header advance-form-card-header">
              <h2 class="card-title ${profileWorker ? 'advance-worker-title' : ''}">${profileWorker ? getWorkerDisplayName(profileWorker) : t('adv_form_title')}</h2>
              ${advanceHistoryWorkerId ? `
                <button type="button" class="btn btn-sm btn-secondary" id="advanceHistoryFromFormBtn" data-profile-advance-history="${advanceHistoryWorkerId}" ${state.advances.some(entry => entry.workerId === advanceHistoryWorkerId) ? '' : `disabled title="${'No advance history available yet'}"`}>
                  ${icon('history')} ${'Advance History'}
                </button>
              ` : ''}
            </div>
            <form class="card-body" id="advanceForm" data-submit-validation="custom">
              <div class="form-grid">
                ${profileWorker ? `
                  <input type="hidden" name="workerId" id="advWorkerSelect" value="${profileWorker.id}" />
                ` : `
                  <div class="form-group full">
                    <label class="form-label">${t('lbl_select_worker')}</label>
                    <select class="form-control" name="workerId" id="advWorkerSelect" required>
                      ${state.workers.filter(w => w.status === 'ACTIVE').map(w => {
                        const fin = getWorkerFinancials(w.id);
                        return `<option value="${w.id}" ${(state.selectedAdvanceWorkerId || 'W001') === w.id ? 'selected' : ''}>${w.id} — ${getWorkerDisplayName(w)} (${formatSignedINR(fin.netBalance)})</option>`;
                      }).join('')}
                    </select>
                  </div>
                `}
                <div class="form-group full" id="advWorkerLiveContext"></div>
                <div class="form-group full">
                  <label class="form-label">${t('lbl_quick_amt')}</label>
                  <div style="display:flex;gap:8px;margin-bottom:8px;">
                    <button type="button" class="btn btn-secondary quick-adv-btn" data-amt="200" style="flex:1;">₹200</button>
                    <button type="button" class="btn btn-secondary quick-adv-btn" data-amt="500" style="flex:1;">₹500</button>
                    <button type="button" class="btn btn-secondary quick-adv-btn" data-amt="1000" style="flex:1;">₹1,000</button>
                  </div>
                  <div class="amount-input-shell advance">
                    <span class="amount-currency advance">₹</span>
                    <input type="number" class="form-control" id="advAmountInput" name="amount" min="1" step="1" placeholder="${t('ph_adv_amt')}" required />
                  </div>
                </div>
                <div class="form-group full" id="advValidationFeedback"></div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_date')}</label>
                  <input type="date" class="form-control" id="advDateInput" name="date" min="${currentMonthStart}" max="${today}" value="${today}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_pay_mode')}</label>
                  <select class="form-control" id="advModeSelect" name="mode">
                    <option value="Cash">${t('mode_cash')}</option>
                    <option value="UPI">${t('mode_upi')}</option>
                  </select>
                </div>
                <div class="form-group" id="advRefGroup">
                  <label class="form-label" id="advRefLabel">${t('lbl_ref_opt')}</label>
                  <input type="text" class="form-control" id="advRefInput" name="ref" placeholder="UPI88912" autocomplete="off" />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_reason_opt')}</label>
                  <input type="text" class="form-control" name="reason" placeholder="${'e.g. Personal / Medical'}" />
                </div>
              </div>
              <button type="submit" class="btn btn-primary" id="saveAdvanceBtn" style="width:100%;margin-top:16px;" disabled>${t('btn_save_adv')}</button>
            </form>
          </div>

        </section>
      `;
    }

    /* --- F. SALARY MANAGEMENT --- */
    function renderSalaryView() {
      const currentMonth = new Date().toISOString().slice(0, 7);
      const availableMonths = Array.from(new Set([
        currentMonth,
        ...state.salaryPeriods.map(period => period.month)
      ])).sort((a, b) => b.localeCompare(a));
      const periods = state.salaryPeriods.filter(p => p.month === state.selectedSalaryMonth);
      const monthOptions = availableMonths.map(month => {
        const period = state.salaryPeriods.find(item => item.month === month);
        const label = period
          ? getPeriodTitle(period)
          : new Date(`${month}-01T00:00:00`).toLocaleDateString('en-IN', {
            month: 'long',
            year: 'numeric'
          });
        return `<option value="${month}" ${state.selectedSalaryMonth === month ? 'selected' : ''}>${label}</option>`;
      }).join('');

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">${t('sal_title')}</h1>
            <p class="page-subtitle">${t('sal_sub')}</p>
          </div>
          <select id="salaryMonthSelect" class="form-control" style="width:200px;">
            ${monthOptions}
          </select>
        </div>

        <!-- Desktop Table -->
        <div class="card desktop-table-wrap">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${t('th_worker')}</th>
                  <th class="num">${t('th_prev_cf')}</th>
                  <th class="num">${t('th_earned_bonus')}</th>
                  <th class="num">${t('th_month_adv')}</th>
                  <th class="num">${t('th_paid')}</th>
                  <th class="num">${t('th_closing_net')}</th>
                  <th>${t('th_status')}</th>
                  <th class="num">${t('th_actions')}</th>
                </tr>
              </thead>
              <tbody>
                ${periods.map(p => {
                  const w = getWorker(p.workerId);
                  const fin = getWorkerFinancials(p.workerId);
                  const row = fin.breakdown.find(b => b.id === p.id) || { openingBalance: 0, gross: p.earned, advances: p.advances, paid: p.paid, pending: 0 };
                  const cColor = row.pending < 0 ? 'var(--warning)' : (row.pending > 0 ? 'var(--danger)' : 'var(--success)');
                  return `
                    <tr>
                      <td><strong>${getWorkerDisplayName(w)}</strong> <span class="badge badge-neutral">${w.id}</span></td>
                      <td class="num">${formatSignedINR(row.openingBalance)}</td>
                      <td class="num">${formatINR(row.gross)} ${p.bonus ? `<span class="badge badge-success">+${formatINR(p.bonus)}</span>` : ''}</td>
                      <td class="num" style="color:var(--warning);">âˆ’${formatINR(row.advances)}</td>
                      <td class="num" style="color:var(--success);">${formatINR(row.paid)}</td>
                      <td class="num" style="color:${cColor};">${formatSignedINR(row.pending)}</td>
                      <td><span class="badge ${p.locked ? 'badge-info' : 'badge-warning'}">${p.locked ? t('st_locked') : t('st_open')}</span></td>
                      <td class="num">
                        <div style="display:inline-flex;gap:6px;">
                          ${!p.locked ? `<button type="button" class="btn btn-sm btn-secondary" data-edit-bonus="${p.id}">${t('btn_bonus')}</button>` : ''}
                          <button type="button" class="btn btn-sm btn-secondary" data-toggle-lock="${p.id}">${p.locked ? t('btn_reopen') : t('btn_lock')}</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Mobile Salary Cards -->
        <div class="mobile-card-list">
          ${periods.map(p => {
            const w = getWorker(p.workerId);
            const fin = getWorkerFinancials(p.workerId);
            const row = fin.breakdown.find(b => b.id === p.id) || { openingBalance: 0, gross: p.earned, advances: p.advances, paid: p.paid, pending: 0 };
            const cColor = row.pending < 0 ? 'var(--warning)' : (row.pending > 0 ? 'var(--danger)' : 'var(--success)');
            return `
              <div class="m-card">
                <div class="m-card-head">
                  <div>
                    <span class="badge badge-neutral">${w.id}</span>
                    <strong style="margin-left:6px;">${getWorkerDisplayName(w)}</strong>
                  </div>
                  <span class="badge ${p.locked ? 'badge-info' : 'badge-warning'}">${p.locked ? t('st_locked') : t('st_open')}</span>
                </div>
                <div class="m-card-grid">
                  <div class="m-field"><span class="m-label">${t('th_prev_cf')}</span><span class="m-val">${formatSignedINR(row.openingBalance)}</span></div>
                  <div class="m-field"><span class="m-label">${t('th_earned_bonus')}</span><span class="m-val">${formatINR(row.gross)}</span></div>
                  <div class="m-field"><span class="m-label">${t('th_month_adv')} / ${t('th_paid')}</span><span class="m-val">âˆ’${formatINR(row.advances)} / ${formatINR(row.paid)}</span></div>
                  <div class="m-field"><span class="m-label">${t('th_closing_net')}</span><span class="m-val" style="color:${cColor};">${formatSignedINR(row.pending)}</span></div>
                </div>
                <div class="m-card-actions">
                  ${!p.locked ? `<button type="button" class="btn btn-secondary" data-edit-bonus="${p.id}">${t('btn_bonus')}</button>` : ''}
                  <button type="button" class="btn btn-secondary" data-toggle-lock="${p.id}">${p.locked ? t('btn_reopen') : t('btn_lock')}</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    /* --- G. MONTH-WISE SALARY LEDGER --- */
    function renderSalaryLedgerView() {
      const fin = getWorkerFinancials(state.selectedLedgerWorkerId);
      const w = getWorker(state.selectedLedgerWorkerId);
      const badgeCls = fin.netBalance < 0 ? 'badge-warning' : (fin.netBalance > 0 ? 'badge-danger' : 'badge-success');
      const badgeLabel = fin.netBalance < 0
        ? `${t('profile_adv_deficit')}: ${formatINR(fin.netBalance)} (${t('profile_auto_rec')})`
        : `${t('profile_payable_due')}: ${formatINR(fin.netBalance)}`;

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">${t('ledger_title')}</h1>
            <p class="page-subtitle">${t('ledger_sub')}</p>
          </div>
          <select id="ledgerWorkerSelect" class="form-control" style="width:240px;">
            ${state.workers.filter(wk => wk.status === 'ACTIVE').map(wk => `
              <option value="${wk.id}" ${wk.id === state.selectedLedgerWorkerId ? 'selected' : ''}>${wk.id} — ${getWorkerDisplayName(wk)}</option>
            `).join('')}
          </select>
        </div>

        <div class="card" style="margin-bottom:18px;">
          <div class="card-header">
            <h2 class="card-title">${getWorkerDisplayName(w)} (${w.id}) — ${t('cum_ledger')}</h2>
            <span class="badge ${badgeCls}">${badgeLabel}</span>
          </div>
          <div class="card-body" style="display:flex;flex-direction:column;gap:12px;">
            ${fin.breakdown.map(m => {
              const pColor = m.pending < 0 ? 'var(--warning)' : (m.pending > 0 ? 'var(--danger)' : 'var(--success)');
              const pillText = m.pending === 0 ? t('st_settled') : `${t('th_closing_net')}: ${formatSignedINR(m.pending)}`;
              return `
                <div style="border:1px solid var(--border-color);border-radius:12px;padding:14px 16px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:6px;">
                    <strong style="font-size:0.96rem;">${getPeriodTitle(m)}</strong>
                    <span class="badge ${m.pending === 0 ? 'badge-success' : 'badge-warning'}">${pillText}</span>
                  </div>
                  <div class="m-card-grid">
                    <div class="m-field"><span class="m-label">${t('lbl_open_cf')}</span><span class="m-val">${formatSignedINR(m.openingBalance)}</span></div>
                    <div class="m-field"><span class="m-label">${t('lbl_sal_earned')}</span><span class="m-val">${formatINR(m.gross)}</span></div>
                    <div class="m-field"><span class="m-label">${t('lbl_adv_ded')}</span><span class="m-val" style="color:var(--warning);">âˆ’${formatINR(m.advances)}</span></div>
                    <div class="m-field"><span class="m-label">${t('th_paid')} / ${t('th_closing_net')}</span><span class="m-val" style="color:${pColor};">${formatINR(m.paid)} / ${formatSignedINR(m.pending)}</span></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    /* --- H. SALARY PAYMENTS & RECEIPTS --- */
    function renderPaymentsView() {
      const today = getLocalDateISO();
      const cashTotal = state.payments.filter(p => p.mode === 'Cash').reduce((s, p) => s + p.amount, 0);
      const upiTotal = state.payments.filter(p => p.mode === 'UPI').reduce((s, p) => s + p.amount, 0);
      const paymentHistory = [...state.payments].sort((a, b) => {
        const timeA = getPaymentTimestamp(a) || Date.parse(a.date) || 0;
        const timeB = getPaymentTimestamp(b) || Date.parse(b.date) || 0;
        return timeB - timeA;
      });

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">${t('pay_title')}</h1>
            <p class="page-subtitle">${t('pay_sub')}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-success">${t('mode_cash')}: ${formatINR(cashTotal)}</span>
            <span class="badge badge-info">${t('mode_upi')}: ${formatINR(upiTotal)}</span>
          </div>
        </div>

        <section class="grid-equal">
          <div class="card">
            <div class="card-header"><h2 class="card-title">${t('pay_form_title')}</h2></div>
            <form class="card-body" id="paymentForm" data-submit-validation="custom">
              <div class="form-grid">
                <div class="form-group full">
                  <label class="form-label">${t('lbl_select_worker')}</label>
                  <select class="form-control" name="workerId" id="payWorkerSelect" required>
                    ${state.workers.filter(w => w.status === 'ACTIVE').map(w => {
                      const fin = getWorkerFinancials(w.id);

                      return `<option value="${w.id}" ${state.selectedPaymentWorkerId === w.id ? 'selected' : ''}>${w.id} — ${getWorkerDisplayName(w)} (${tag})</option>`;
                    }).join('')}
                  </select>
                </div>

                <div class="form-group full" id="payableBreakdownBox"></div>

                <div class="form-group full">
                  <label class="form-label">${t('lbl_pay_amt')}</label>
                  <div style="display:flex;gap:8px;margin-bottom:8px;" id="quickPayFillRow"></div>
                  <div class="amount-input-shell">
                    <span class="amount-currency">₹</span>
                    <input type="number" class="form-control" id="payAmountInput" name="amount" min="1" step="1" placeholder="${t('ph_pay_amt')}" required />
                  </div>
                </div>

                <div class="form-group full" id="payValidationFeedback"></div>

                <div class="form-group">
                  <label class="form-label">${t('lbl_date')}</label>
                  <input type="date" class="form-control" id="payDateInput" name="date" max="${today}" value="${today}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_pay_mode')}</label>
                  <select class="form-control" id="payModeSelect" name="mode">
                    <option value="Cash">${t('mode_cash')}</option>
                    <option value="UPI">${t('mode_upi')}</option>
                  </select>
                </div>
                <div class="form-group" id="payUpiRefGroup">
                  <label class="form-label" id="payUpiLabel">${t('lbl_upi_req')}</label>
                  <input type="text" class="form-control" id="payUpiInput" name="upiRef" placeholder="UTR9823412" autocomplete="off" />
                  <div id="payUpiFeedback" style="margin-top:7px;"></div>
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_notes_opt')}</label>
                  <input type="text" class="form-control" name="notes" placeholder="${'e.g. Bill #14 passed'}" />
                </div>
              </div>
              <button type="submit" class="btn btn-primary" id="submitPayBtn" style="width:100%;margin-top:16px;" disabled>${t('btn_confirm_pay')}</button>
            </form>
          </div>

          <div class="card">
            <div class="card-header"><h2 class="card-title">${'Workers with Salary Due'}</h2></div>
            <div class="card-body" style="display:flex;flex-direction:column;gap:10px;">
              ${state.workers.filter(w => w.status === 'ACTIVE').map(w => {
                const fin = getWorkerFinancials(w.id);
                const canPay = fin.netBalance > 0;
                return `
                  <button type="button" data-select-pay-worker="${w.id}" style="width:100%;text-align:left;border:1px solid var(--border-color);border-radius:10px;padding:12px;background:${state.selectedPaymentWorkerId === w.id ? 'var(--accent-soft)' : 'var(--bg-surface)'};">
                    <div style="display:flex;justify-content:space-between;gap:8px;">
                      <strong>${getWorkerDisplayName(w)} (${w.id})</strong>
                      <strong style="color:${canPay ? 'var(--danger)' : 'var(--text-muted)'};">${formatINR(fin.totalOutstanding)}</strong>
                    </div>
                    <div style="font-size:0.75rem;color:var(--text-muted);margin-top:3px;">
                      ${fin.netBalance < 0
                        ? ('Advance minus - salary blocked')
                        : fin.netBalance === 0
                          ? ('Settled')
                          : ('Salary payment due')}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </section>

        <section class="card" style="margin-top:18px;">
          <div class="card-header">
            <h2 class="card-title">${t('pay_hist_title')}</h2>
            <span class="badge badge-neutral">${paymentHistory.length}</span>
          </div>
          <div class="card-body">
            ${paymentHistory.length ? `
              <div class="payment-history-list">
                ${paymentHistory.map(payment => {
                  const worker = getWorker(payment.workerId);
                  const allocations = (payment.allocations || []).map(allocation => getPeriodTitle(allocation)).join(', ');
                  return `
                    <article class="payment-history-item">
                      <div class="payment-history-main">
                        <div class="payment-history-top">
                          <strong>${getWorkerDisplayName(worker)} (${worker.id})</strong>
                          <strong class="payment-history-amount">${formatINR(payment.amount)}</strong>
                        </div>
                        <div class="payment-history-meta">
                          <span>${t('lbl_date')}: ${formatDateIN(payment.date)}</span>
                          <span>${t('lbl_time')}: ${formatPaymentTime(payment)}</span>
                          <span>${payment.mode === 'Cash' ? t('mode_cash') : t('mode_upi')}</span>
                          <span>${'Recorded by'}: ${escapeReceiptText(payment.createdBy || 'Not recorded')}</span>
                          ${allocations ? `<span>${allocations}</span>` : ''}
                          ${payment.receiptImageSavedAt
                            ? `<span class="badge badge-success">${t('receipt_saved_status')}</span>`
                            : ''}
                        </div>
                      </div>
                      <button type="button" class="btn btn-sm btn-secondary" data-receipt-id="${payment.id}">${icon('book-open')} ${t('btn_receipt')}</button>
                    </article>
                  `;
                }).join('')}
              </div>
            ` : `<div class="validation-box is-info">${t('no_payments')}</div>`}
          </div>
        </section>
      `;
    }

    /* --- I. REPORTS --- */
    function renderReportsView() {
      const rows = state.workers.filter(w => w.status === 'ACTIVE').map(w => {
        const fin = getWorkerFinancials(w.id);
        return {
          id: w.id,
          name: getWorkerDisplayName(w),
          wage: w.dailyWage,
          earned: fin.totalEarned,
          advances: fin.totalAdvances,
          paid: fin.totalPaid,
          netBalance: fin.netBalance
        };
      });

      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">${t('rep_title')}</h1>
            <p class="page-subtitle">${t('rep_sub')}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary" id="exportCsvBtn">${icon('download')} ${t('btn_export_csv')}</button>
            <button type="button" class="btn btn-primary" id="printPayrollBtn">${icon('printer')} ${t('btn_print_pdf')}</button>
          </div>
        </div>

        <div class="card desktop-table-wrap">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>${t('th_id')}</th>
                  <th>${t('th_worker')}</th>
                  <th class="num">${t('th_daily_wage')}</th>
                  <th class="num">${t('lbl_total_earned')}</th>
                  <th class="num">${t('lbl_total_adv')}</th>
                  <th class="num">${t('lbl_total_paid')}</th>
                  <th class="num">${t('th_net_bal')}</th>
                </tr>
              </thead>
              <tbody>
                ${rows.map(r => {
                  const cColor = r.netBalance < 0 ? 'var(--warning)' : (r.netBalance > 0 ? 'var(--danger)' : 'var(--success)');
                  return `
                    <tr>
                      <td><span class="badge badge-info">${r.id}</span></td>
                      <td><strong>${r.name}</strong></td>
                      <td class="num">${formatINR(r.wage)}</td>
                      <td class="num">${formatINR(r.earned)}</td>
                      <td class="num">${formatINR(r.advances)}</td>
                      <td class="num">${formatINR(r.paid)}</td>
                      <td class="num" style="color:${cColor};">${formatSignedINR(r.netBalance)}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="mobile-card-list">
          ${rows.map(r => {
            const cColor = r.netBalance < 0 ? 'var(--warning)' : (r.netBalance > 0 ? 'var(--danger)' : 'var(--success)');
            return `
              <div class="m-card">
                <div class="m-card-head">
                  <strong>${r.id} — ${r.name}</strong>
                  <span class="badge ${r.netBalance < 0 ? 'badge-warning' : (r.netBalance > 0 ? 'badge-danger' : 'badge-success')}">${formatSignedINR(r.netBalance)}</span>
                </div>
                <div class="m-card-grid">
                  <div class="m-field"><span class="m-label">${t('lbl_total_earned')}</span><span class="m-val">${formatINR(r.earned)}</span></div>
                  <div class="m-field"><span class="m-label">${t('lbl_total_adv')}</span><span class="m-val">${formatINR(r.advances)}</span></div>
                  <div class="m-field"><span class="m-label">${t('lbl_total_paid')}</span><span class="m-val">${formatINR(r.paid)}</span></div>
                  <div class="m-field"><span class="m-label">${t('th_net_bal')}</span><span class="m-val" style="color:${cColor};">${formatSignedINR(r.netBalance)}</span></div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    /* --- J. SETTINGS --- */
    function renderSettingsView() {
      const authConfig = window.SeleryAuth.getConfig();
      const admin1 = authConfig.admins.find(admin => admin.id === 'admin1') || {};
      const admin2 = authConfig.admins.find(admin => admin.id === 'admin2') || {};
      return `
        <div class="page-header">
          <div>
            <h1 class="page-title">${t('set_title')}</h1>
            <p class="page-subtitle">${t('set_sub')}</p>
          </div>
        </div>

        <div class="card settings-card">
          <form id="settingsForm">
            <div class="settings-section">
              <div class="settings-section-title">${icon('building-2')} ${'Company Identity'}</div>
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label">${t('lbl_comp_name')}</label>
                  <input type="text" class="form-control" name="companyName" value="${state.settings.companyName}" required />
                </div>
              </div>
            </div>
            <div class="settings-section">
              <div class="settings-section-title">${icon('users')} Admin Accounts</div>
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label">Admin 1 Name</label>
                  <input type="text" class="form-control" name="admin1Name" value="${admin1.name || ''}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Admin 1 Username</label>
                  <input type="text" class="form-control" name="admin1Username" value="${admin1.username || ''}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Admin 1 New Password</label>
                  <input type="password" class="form-control" name="admin1Password" minlength="6" autocomplete="new-password" placeholder="Leave blank to keep current" />
                </div>
                <div class="form-group">
                  <label class="form-label">Admin 2 Name</label>
                  <input type="text" class="form-control" name="admin2Name" value="${admin2.name || ''}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Admin 2 Username</label>
                  <input type="text" class="form-control" name="admin2Username" value="${admin2.username || ''}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Admin 2 New Password</label>
                  <input type="password" class="form-control" name="admin2Password" minlength="6" autocomplete="new-password" placeholder="Leave blank to keep current" />
                </div>
              </div>
            </div>
            <div class="settings-section">
              <div class="settings-section-title">${icon('indian-rupee')} ${'Payroll Rules'}</div>
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label">${t('lbl_def_wage')}</label>
                  <input type="number" class="form-control" name="defaultDailyWage" value="${state.settings.defaultDailyWage}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_half_mult')}</label>
                  <select class="form-control" name="halfDayRatio">
                    <option value="0.5" ${state.settings.halfDayRatio === 0.5 ? 'selected' : ''}>50% (${'Half Pay'})</option>
                    <option value="0.6" ${state.settings.halfDayRatio === 0.6 ? 'selected' : ''}>60%</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_max_buf')}</label>
                  <input type="number" class="form-control" name="maxOverAdvanceDays" min="1" max="60" value="${state.settings.maxOverAdvanceDays || 10}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_hol_rule')}</label>
                  <select class="form-control" name="holidayPaid">
                    <option value="false" ${!state.settings.holidayPaid ? 'selected' : ''}>${'Unpaid Holiday (₹0)'}</option>
                    <option value="true" ${state.settings.holidayPaid ? 'selected' : ''}>${'Paid Holiday (Full Wage)'}</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="settings-actions">
              <button type="submit" class="btn btn-primary">${icon('check-circle')} ${t('btn_save_set')}</button>
            </div>
          </form>
        </div>
      `;
    }

    /* ==========================================================================
       7. VIEW ROUTER & EVENT BINDING
       ========================================================================== */
    let inlineValidationSequence = 0;

    function getInlineValidationMessage(control) {
      const validity = control.validity;
      if (validity.valueMissing) return 'This field is required.';
      if (validity.typeMismatch) {
        if (control.type === 'email') return 'Enter a valid email address.';
        if (control.type === 'url') return 'Enter a valid web address.';
        return 'Enter a valid value.';
      }
      if (validity.patternMismatch) return 'Use the required format.';
      if (validity.tooShort) return `Enter at least ${control.minLength} characters.`;
      if (validity.tooLong) return `Enter no more than ${control.maxLength} characters.`;
      if (validity.rangeUnderflow) return control.type === 'date' || control.type === 'month'
        ? 'Choose a date within the allowed range.'
        : `Enter a value of at least ${control.min}.`;
      if (validity.rangeOverflow) return control.type === 'date' || control.type === 'month'
        ? 'Choose a date within the allowed range.'
        : `Enter a value no greater than ${control.max}.`;
      if (validity.stepMismatch || validity.badInput) return 'Enter a valid value.';
      if (validity.customError && control.dataset.formattedAmount === 'true') {
        const amount = parseAmount(control.value);
        const min = control.getAttribute('min');
        const max = control.getAttribute('max');
        if (min !== null && amount < Number(min)) return `Enter at least ₹${formatIndianAmount(min)}.`;
        if (max !== null && amount > Number(max)) return `Enter no more than ₹${formatIndianAmount(max)}.`;
      }
      if (validity.customError) return control.validationMessage || 'Check this value.';
      return 'Check this value.';
    }

    function getInlineValidationTrigger(control) {
      return control.matches('select')
        ? control.closest('.custom-select-shell')?.querySelector('.custom-select-trigger')
        : null;
    }

    function addInlineErrorDescription(element, errorId) {
      const ids = (element.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean);
      if (!ids.includes(errorId)) ids.push(errorId);
      element.setAttribute('aria-describedby', ids.join(' '));
      element.setAttribute('aria-invalid', 'true');
    }

    function removeInlineErrorDescription(element, errorId) {
      const ids = (element.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter(id => id && id !== errorId);
      if (ids.length) element.setAttribute('aria-describedby', ids.join(' '));
      else element.removeAttribute('aria-describedby');
      element.removeAttribute('aria-invalid');
    }

    function showInlineFieldError(control) {
      const group = control.closest('.form-group');
      const host = group || control.parentElement;
      if (!host) return;
      const monthAmountShell = control.closest('.month-amount-shell');

      let errorId = control.dataset.inlineErrorId;
      let error = errorId ? document.getElementById(errorId) : null;
      if (!error) {
        errorId = `inlineFieldError-${++inlineValidationSequence}`;
        error = document.createElement('div');
        error.id = errorId;
        error.className = 'inline-field-error';
        error.setAttribute('role', 'alert');
        control.dataset.inlineErrorId = errorId;
      }

      if (monthAmountShell) monthAmountShell.insertAdjacentElement('afterend', error);
      else if (!error.parentElement) host.appendChild(error);
      error.textContent = getInlineValidationMessage(control);
      addInlineErrorDescription(control, errorId);
      const trigger = getInlineValidationTrigger(control);
      if (trigger) addInlineErrorDescription(trigger, errorId);
      if (group) group.classList.add('has-inline-error');
    }

    function clearInlineFieldError(control) {
      const errorId = control.dataset.inlineErrorId;
      if (!errorId) return;

      document.getElementById(errorId)?.remove();
      delete control.dataset.inlineErrorId;
      removeInlineErrorDescription(control, errorId);
      const trigger = getInlineValidationTrigger(control);
      if (trigger) removeInlineErrorDescription(trigger, errorId);

      const group = control.closest('.form-group');
      if (group && !group.querySelector('[aria-invalid="true"]')) {
        group.classList.remove('has-inline-error');
      }
    }

    function enableInlineFormValidation(root) {
      root.querySelectorAll('form').forEach(form => {
        form.noValidate = true;
        form.querySelectorAll('select[name="mode"]').forEach(modeSelect => {
          const referenceInput = form.querySelector('input[name="upiRef"], input[name="ref"]');
          if (!referenceInput) return;
          referenceInput.minLength = 6;
          referenceInput.maxLength = 15;
          referenceInput.pattern = '[A-Za-z0-9]{6,15}';
          const updateReferenceRequirement = () => {
            const isUpi = modeSelect.value === 'UPI';
            const reference = referenceInput.value.trim().toUpperCase();
            const duplicateReference = isUpi && reference &&
              state.payments.some(payment => String(payment.upiRef || '').trim().toUpperCase() === reference);
            referenceInput.required = isUpi;
            referenceInput.setCustomValidity(duplicateReference
              ? 'This UPI/UTR reference is already used.'
              : '');
            if (referenceInput.validity.valid) clearInlineFieldError(referenceInput);
            else showInlineFieldError(referenceInput);
            updateFormSubmitAvailability(form);
          };
          modeSelect.addEventListener('change', updateReferenceRequirement);
          referenceInput.addEventListener('input', updateReferenceRequirement);
          updateReferenceRequirement();
        });
        updateFormSubmitAvailability(form);
      });
    }

    function updateFormSubmitAvailability(form) {
      if (!(form instanceof HTMLFormElement)) return;

      const buttons = Array.from(document.querySelectorAll('button[type="submit"], input[type="submit"]'))
        .filter(button => button.form === form);
      if (buttons.length === 0) return;

      const controls = Array.from(form.elements).filter(control => control.willValidate);
      const valid = controls.every(control => control.validity.valid);
      if (form.dataset.submitValidation === 'custom') {
        if (!valid) buttons.forEach(button => { button.disabled = true; });
        return;
      }

      buttons.forEach(button => {
        if (button.dataset.validationInitiallyDisabled === undefined) {
          button.dataset.validationInitiallyDisabled = String(button.disabled);
        }
        button.disabled = button.dataset.validationInitiallyDisabled === 'true' ||
          form.dataset.submitPending === 'true' ||
          !valid;
      });
    }

    function releasePendingFormSubmission(form) {
      if (!(form instanceof HTMLFormElement)) return;
      delete form.dataset.submitPending;
      updateFormSubmitAvailability(form);
    }

    function releasePendingFormSubmissions() {
      document.querySelectorAll('form[data-submit-pending="true"]').forEach(releasePendingFormSubmission);
    }

    function handleInlineFormSubmit(event) {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (form.dataset.submitPending === 'true') {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }

      const controls = Array.from(form.elements).filter(control => control.willValidate);
      controls.forEach(clearInlineFieldError);
      const invalidControls = controls.filter(control => !control.validity.valid);
      if (invalidControls.length === 0) {
        form.dataset.submitPending = 'true';
        updateFormSubmitAvailability(form);
        window.setTimeout(() => {
          if (!form.isConnected || document.body.classList.contains('modal-open')) return;
          delete form.dataset.submitPending;
          updateFormSubmitAvailability(form);
        }, 0);
        return;
      }

      event.preventDefault();
      event.stopImmediatePropagation();
      invalidControls.forEach(showInlineFieldError);

      const control = invalidControls[0];
      const focusTarget = getInlineValidationTrigger(control) || control;
      focusTarget.focus({ preventScroll: true });
      focusTarget.scrollIntoView({ block: 'center' });
    }

    function handleInlineFieldInput(event) {
      const control = event.target;
      if (!control.matches('input, select, textarea')) return;
      if (control.validity.valid) clearInlineFieldError(control);
      else showInlineFieldError(control);
      updateFormSubmitAvailability(control.form);
    }

    function handleInlineFieldBlur(event) {
      const control = event.target;
      if (!control.matches('input, select, textarea') || !control.willValidate) return;
      if (control.validity.valid) clearInlineFieldError(control);
      else showInlineFieldError(control);
      updateFormSubmitAvailability(control.form);
    }

    function bindConfirmationActionProtection() {
      document.addEventListener('click', event => {
        const target = event.target;
        const button = target instanceof Element ? target.closest('button[id^="confirm"]') : null;
        if (!button) return;
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
      }, true);
    }

    function captureAdvanceDraft(workerIdOverride = null) {
      const form = document.getElementById('advanceForm');
      if (!form) return;

      const workerId = workerIdOverride || form.elements.namedItem('workerId')?.value || state.selectedAdvanceWorkerId;
      if (!workerId) return;
      if (!state.advanceDraftByWorker || typeof state.advanceDraftByWorker !== 'object' || Array.isArray(state.advanceDraftByWorker)) {
        state.advanceDraftByWorker = {};
      }

      const draft = {};
      Array.from(form.elements).forEach(control => {
        if (!control.name || control.name === 'workerId' || control.type === 'submit' || control.type === 'button' || control.type === 'hidden') return;
        draft[control.name] = control.value;
      });
      if (![draft.amount, draft.ref, draft.reason].some(value => String(value || '').trim())) {
        delete state.advanceDraftByWorker[workerId];
        return;
      }
      state.advanceDraftByWorker[workerId] = draft;
    }

    function restoreAdvanceDraft() {
      const form = document.getElementById('advanceForm');
      if (!form) return;

      const workerId = form.elements.namedItem('workerId')?.value || state.selectedAdvanceWorkerId;
      const draft = workerId && state.advanceDraftByWorker
        ? state.advanceDraftByWorker[workerId]
        : null;
      if (!draft || typeof draft !== 'object' || Array.isArray(draft)) {
        ['amount', 'ref', 'reason'].forEach(name => {
          const control = form.elements.namedItem(name);
          if (control) control.value = '';
        });
        return;
      }

      Array.from(form.elements).forEach(control => {
        if (!control.name || control.name === 'workerId' || control.type === 'submit' || control.type === 'button' || control.type === 'hidden') return;
        if (!Object.prototype.hasOwnProperty.call(draft, control.name)) return;
        const value = String(draft[control.name]);
        if (control.tagName === 'SELECT' && !Array.from(control.options).some(option => option.value === value)) return;
        control.value = value;
        if (control.tagName === 'SELECT') {
          const trigger = control.parentElement.querySelector('.custom-select-trigger');
          const selected = control.options[control.selectedIndex];
          if (trigger) trigger.textContent = selected ? selected.textContent : '';
          control.parentElement.querySelectorAll('.custom-select-option').forEach(option => {
            const isSelected = option.dataset.value === control.value;
            option.classList.toggle('is-selected', isSelected);
            option.setAttribute('aria-selected', String(isSelected));
          });
        }
      });
    }

    function renderActiveView(preserveAdvanceDraft = true) {
      if (preserveAdvanceDraft && state.activeRoute === 'advances') captureAdvanceDraft();
      const container = document.getElementById('viewContainer');
      const routes = {
        dashboard: renderDashboardView,
        workers: renderWorkersView,
        profile: renderWorkerProfileView,
        'month-payment': renderMonthPaymentView,
        'advance-history': renderAdvanceHistoryView,
        'salary-history': renderSalaryHistoryView,
        attendance: renderAttendanceView,
        advances: renderAdvancesView,
        salary: renderSalaryView,
        ledger: renderSalaryLedgerView,
        payments: renderPaymentsView,
        reports: renderReportsView,
      };
      const previousProgressWidth = state.activeRoute === 'attendance'
        ? container.querySelector('.attendance-progress-fill')?.style.width
        : null;
      const previousRoute = container.dataset.renderedRoute;
      const routeChanged = previousRoute && previousRoute !== state.activeRoute;
      container.innerHTML = (routes[state.activeRoute] || renderWorkersView)();
      container.dataset.renderedRoute = state.activeRoute;
      const progressFill = container.querySelector('.attendance-progress-fill');
      if (previousProgressWidth && progressFill && previousProgressWidth !== progressFill.style.width) {
        const targetWidth = progressFill.style.width;
        progressFill.style.width = previousProgressWidth;
        window.requestAnimationFrame(() => {
          if (progressFill.isConnected) progressFill.style.width = targetWidth;
        });
      }
      if (routeChanged) {
        container.classList.remove('is-view-entering');
        void container.offsetWidth;
        container.classList.add('is-view-entering');
      }
      enableInlineFormValidation(container);
      bindDynamicEvents();
    }

    function enhanceNativeSelects(root) {
      root.querySelectorAll('select:not([data-native-select])').forEach(select => {
        if (select.dataset.customEnhanced === 'true') return;
        select.dataset.customEnhanced = 'true';

        const shell = document.createElement('div');
        shell.className = 'custom-select-shell';

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'custom-select-trigger';

        const menu = document.createElement('div');
        menu.className = 'custom-select-menu';
        menu.setAttribute('role', 'listbox');

        const updateTrigger = () => {
          const selected = select.options[select.selectedIndex];
          trigger.textContent = selected ? selected.textContent : '';
        };

        const closeMenu = () => {
          shell.classList.remove('is-open');
          shell.classList.remove('opens-up');
          trigger.setAttribute('aria-expanded', 'false');
        };

        updateTrigger();
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');

        Array.from(select.options).forEach(option => {
          const item = document.createElement('button');
          item.type = 'button';
          item.className = 'custom-select-option';
          item.textContent = option.textContent;
          item.dataset.value = option.value;
          item.setAttribute('role', 'option');
          if (option.selected) item.classList.add('is-selected');

          item.addEventListener('click', () => {
            select.value = option.value;
            menu.querySelectorAll('.custom-select-option').forEach(el => el.classList.remove('is-selected'));
            item.classList.add('is-selected');
            updateTrigger();
            closeMenu();
            select.dispatchEvent(new Event('change', { bubbles: true }));
          });
          menu.appendChild(item);
        });

        trigger.addEventListener('click', () => {
          document.querySelectorAll('.custom-select-shell.is-open').forEach(openShell => {
            if (openShell !== shell) {
              openShell.classList.remove('is-open', 'opens-up');
            }
          });
          const isOpen = shell.classList.toggle('is-open');
          shell.classList.remove('opens-up');
          if (isOpen) {
            const triggerRect = trigger.getBoundingClientRect();
            const isMobile = window.matchMedia('(max-width: 768px)').matches;
            const lowerBoundary = window.innerHeight;
            const spaceBelow = lowerBoundary - triggerRect.bottom - 6;
            const spaceAbove = Math.max(0, triggerRect.top - 6);
            const openAbove = isMobile
              ? (spaceAbove >= 48 || spaceAbove >= spaceBelow)
              : (menu.scrollHeight > spaceBelow && spaceAbove > spaceBelow);
            if (openAbove) {
              shell.classList.add('opens-up');
              menu.style.maxHeight = `${Math.min(220, spaceAbove)}px`;
            } else {
              menu.style.maxHeight = '220px';
            }
          }
          trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });

        select.parentNode.insertBefore(shell, select);
        shell.appendChild(trigger);
        shell.appendChild(menu);
        shell.appendChild(select);
      });

      if (!document.documentElement.dataset.customSelectBound) {
        document.documentElement.dataset.customSelectBound = 'true';
        document.addEventListener('click', event => {
          if (!event.target.closest('.custom-select-shell')) {
            document.querySelectorAll('.custom-select-shell.is-open').forEach(shell => {
              shell.classList.remove('is-open', 'opens-up');
              shell.querySelector('.custom-select-trigger')?.setAttribute('aria-expanded', 'false');
            });
          }
        });
        document.addEventListener('keydown', event => {
          if (event.key === 'Escape') {
            document.querySelectorAll('.custom-select-shell.is-open').forEach(shell => {
              shell.classList.remove('is-open', 'opens-up');
              shell.querySelector('.custom-select-trigger')?.setAttribute('aria-expanded', 'false');
            });
          }
        });
      }
    }

    function bindDynamicEvents() {
      enhanceNativeSelects(document);
      enhanceAmountInputs(document);
      restoreAdvanceDraft();

      const printPayrollBtn = document.getElementById('printPayrollBtn');
      if (printPayrollBtn) printPayrollBtn.addEventListener('click', () => window.print());

      document.querySelectorAll('[data-back-route]').forEach(el => {
        el.addEventListener('click', () => {
          closeMobileDrawer();
          navigateBack(el.getAttribute('data-back-route'));
        });
      });

      document.querySelectorAll('[data-route]').forEach(el => {
        el.addEventListener('click', () => {
          closeMobileDrawer();
          const route = el.getAttribute('data-route');
          navigateTo(route);
        });
      });

      document.querySelectorAll('[data-profile-advance-route]').forEach(btn => {
        btn.addEventListener('click', () => {
          const workerId = btn.getAttribute('data-profile-advance-route');
          state.selectedWorkerId = workerId;
          state.selectedAdvanceWorkerId = workerId;
          state.advanceReturnToProfile = workerId;
          navigateTo('advances');
        });
      });

      document.querySelectorAll('[data-profile-salary-history]').forEach(btn => {
        btn.addEventListener('click', () => {
          const workerId = btn.getAttribute('data-profile-salary-history');
          if (state.selectedSalaryHistoryWorkerId !== workerId) {
            state.selectedSalaryHistoryWorkerId = workerId;
            state.selectedSalaryHistoryMonth = state.selectedProfileMonth || new Date().toISOString().slice(0, 7);
          }
          state.selectedWorkerId = workerId;
          navigateTo('salary-history');
        });
      });

      document.querySelectorAll('[data-profile-advance-history]').forEach(btn => {
        const openHistoryPage = () => {
          const wid = btn.getAttribute('data-profile-advance-history');
          if (!state.advances.some(entry => entry.workerId === wid)) {
            showToast('No advance history available yet.');
            return;
          }
          const fromAdvanceForm = btn.id === 'advanceHistoryFromFormBtn';
          state.advanceHistoryReturnRoute = fromAdvanceForm ? 'advances' : 'profile';
          if (fromAdvanceForm || state.selectedAdvanceHistoryWorkerId !== wid) {
            state.selectedAdvanceHistoryWorkerId = wid;
            state.selectedAdvanceHistoryMonth = fromAdvanceForm
              ? new Date().toISOString().slice(0, 7)
              : (state.selectedProfileMonth || new Date().toISOString().slice(0, 7));
          }
          state.selectedWorkerId = wid;
          if (fromAdvanceForm) state.selectedAdvanceWorkerId = wid;
          navigateTo('advance-history');
        };
        btn.addEventListener('click', openHistoryPage);
        if (btn.tagName !== 'BUTTON') {
          btn.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              openHistoryPage();
            }
          });
        }
      });

      document.querySelectorAll('[data-profile-pay]').forEach(btn => {
        btn.addEventListener('click', () => {
          const wid = btn.getAttribute('data-profile-pay');
          const w = getWorker(wid);
          const fin = getWorkerFinancials(wid);
          if (w.status !== 'ACTIVE' || fin.netBalance <= 0) return;
          const today = getLocalDateISO();

          openModal(
            `${'Pay Salary'} — ${getWorkerDisplayName(w)}`,
            `
              <form id="profilePaymentForm" class="form-grid">
                <div class="form-group full">
                  <label class="form-label">${t('lbl_pay_amt')}</label>
                  <input type="number" class="form-control" name="amount" min="1" max="${fin.totalOutstanding}" step="1" required placeholder="${'Outstanding amount'}" />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_date')}</label>
                  <input type="date" class="form-control" name="date" min="${w.joiningDate}" max="${today}" value="${today}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_pay_mode')}</label>
                  <select class="form-control" id="profilePayMode" name="mode">
                    <option value="Cash">${t('mode_cash')}</option>
                    <option value="UPI">${t('mode_upi')}</option>
                  </select>
                </div>
                <div class="form-group full" id="profilePayUpiGroup" style="display:none;">
                  <label class="form-label">${t('lbl_upi_req')}</label>
                  <input type="text" class="form-control" name="upiRef" placeholder="UTR9823412" autocomplete="off" />
                </div>
                <div class="form-group full">
                  <label class="form-label">${t('lbl_notes_opt')}</label>
                  <input type="text" class="form-control" name="notes" placeholder="${'Payment notes'}" />
                </div>
              </form>
              <div class="validation-box is-success" style="margin-top:12px;">${t('lbl_max_payable')} <strong>${formatINR(fin.totalOutstanding)}</strong></div>
            `,
            `<button type="submit" form="profilePaymentForm" class="btn btn-primary">${'Confirm Salary'}</button>`
          );

          const modeSelect = document.getElementById('profilePayMode');
          const upiGroup = document.getElementById('profilePayUpiGroup');
          modeSelect.addEventListener('change', () => {
            upiGroup.style.display = modeSelect.value === 'UPI' ? '' : 'none';
          });

          document.getElementById('profilePaymentForm').addEventListener('submit', event => {
            event.preventDefault();
            const fd = new FormData(event.currentTarget);
            const amount = parseAmount(fd.get('amount'));
            const date = fd.get('date');
            const mode = fd.get('mode');
            const upiRef = String(fd.get('upiRef') || '').trim();
            const notes = String(fd.get('notes') || '').trim();

            const latestFin = getWorkerFinancials(wid);
            if (!Number.isInteger(amount) || amount <= 0 || amount > latestFin.totalOutstanding) {
              showToast(`${t('err_overpay')} ${formatINR(latestFin.totalOutstanding)}`);
              return;
            }
            if (date > today || date < w.joiningDate) {
              showToast(t('not_joined'));
              return;
            }
            if (mode === 'UPI') {
              if (upiRef.length < 6 || upiRef.length > 15 || !/^[A-Za-z0-9]+$/.test(upiRef)) {
                showToast('UPI/UTR must contain 6–15 letters/numbers.');
                return;
              }
              const duplicateRef = state.payments.some(p => String(p.upiRef || '').trim().toUpperCase() === upiRef.toUpperCase());
              if (duplicateRef) {
                showToast('This UPI/UTR reference is already used.');
                return;
              }
            }

            setPaymentConfirmationPending(true);
            openModal(
              t('modal_confirm_pay_title'),
              `
                <div style="display:flex;flex-direction:column;gap:10px;font-size:0.88rem;">
                  <div style="background:var(--bg-subtle);padding:12px;border-radius:12px;display:flex;flex-direction:column;gap:7px;">
                    <div><strong>${t('th_worker')}:</strong> ${getWorkerDisplayName(w)} (${w.id})</div>
                    <div><strong>${t('lbl_pay_amt')}:</strong> ${formatINR(amount)} · ${mode === 'Cash' ? t('mode_cash') : t('mode_upi')}</div>
                    ${mode === 'UPI' ? `<div><strong>UPI/UTR:</strong> ${upiRef.toUpperCase()}</div>` : ''}
                    <div><strong>${'Before payment'}:</strong> ${formatINR(latestFin.totalOutstanding)}</div>
                    <div><strong>${'After payment'}:</strong> ${formatINR(latestFin.totalOutstanding - amount)}</div>
                  </div>
                </div>
              `,
              `
                <button type="button" class="btn btn-secondary" id="cancelProfilePayment">${t('btn_cancel')}</button>
                <button type="button" class="btn btn-primary" id="confirmProfilePayment">${t('btn_confirm_and_save')}</button>
              `
            );

            document.getElementById('cancelProfilePayment').addEventListener('click', closeModal);
            document.getElementById('confirmProfilePayment').addEventListener('click', () => {
              const latest = getWorkerFinancials(wid);
              if (latest.netBalance < 0 || amount > latest.totalOutstanding) {
                closeModal();
                showToast('Salary cannot be paid now.');
                return;
              }

              let remaining = amount;
              const allocations = [];
              state.salaryPeriods
                .filter(period => period.workerId === wid)
                .sort((a, b) => a.month.localeCompare(b.month))
                .forEach(period => {
                  if (remaining <= 0) return;
                  const pending = Math.max(0, (period.earned + (period.bonus || 0)) - period.advances - (period.deductions || 0) - period.paid);
                  if (pending > 0) {
                    const allocation = Math.min(pending, remaining);
                    period.paid += allocation;
                    remaining -= allocation;
                    allocations.push({ month: period.month, monthLabel: period.monthLabel, amount: allocation });
                  }
                });

              const payment = {
                id: `PAY_${Date.now()}`,
                createdBy: getCurrentAdminActor(),
                workerId: wid,
                date,
                paidAt: new Date().toISOString(),
                amount,
                mode,
                upiRef: mode === 'UPI' ? upiRef.toUpperCase() : '',
                notes,
                allocations
              };
              state.payments.push(payment);
              saveState();
              logActivity(`${getWorkerDisplayName(w)} (${wid}) — ${'Salary'} ${formatINR(amount)} (${mode})`);
              closeModal();
              renderActiveView();
              openPaymentReceipt(payment);
              showToast(`${'Salary payment saved'} — ${formatINR(amount)}`);
            });
          });
        });
      });

      document.querySelectorAll('[data-open-profile]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedWorkerId = btn.getAttribute('data-open-profile');
          navigateTo('profile');
        });
      });

      const advanceHistoryMonthSelect = document.getElementById('advanceHistoryMonthSelect');
      if (advanceHistoryMonthSelect) {
        advanceHistoryMonthSelect.addEventListener('change', event => {
          const currentMonth = new Date().toISOString().slice(0, 7);
          const minimumMonth = getWorker(state.selectedWorkerId).joiningDate.slice(0, 7);
          const selectedMonth = event.target.value;
          if (!selectedMonth || selectedMonth > currentMonth || selectedMonth < minimumMonth) {
            event.target.value = state.selectedAdvanceHistoryMonth;
            showToast('Choose a month between the worker’s joining month and the current month.');
            return;
          }
          state.selectedAdvanceHistoryMonth = selectedMonth;
          saveState();
          renderActiveView();
        });
      }

      const salaryHistoryMonthSelect = document.getElementById('salaryHistoryMonthSelect');
      if (salaryHistoryMonthSelect) {
        salaryHistoryMonthSelect.addEventListener('change', event => {
          const currentMonth = new Date().toISOString().slice(0, 7);
          const minimumMonth = getWorker(state.selectedWorkerId).joiningDate.slice(0, 7);
          const selectedMonth = event.target.value;
          if (!selectedMonth || selectedMonth > currentMonth || selectedMonth < minimumMonth) {
            event.target.value = state.selectedSalaryHistoryMonth;
            showToast('Choose a month between the worker’s joining month and the current month.');
            return;
          }
          state.selectedSalaryHistoryWorkerId = state.selectedWorkerId;
          state.selectedSalaryHistoryMonth = selectedMonth;
          saveState();
          renderActiveView();
        });
      }

      const exportAdvanceHistoryButton = document.getElementById('exportAdvanceHistoryCsvBtn');
      if (exportAdvanceHistoryButton) {
        exportAdvanceHistoryButton.addEventListener('click', () => {
          confirmAdvanceHistoryCsvDownload(state.selectedWorkerId);
        });
      }

      const exportSelectedAdvanceHistoryButton = document.getElementById('exportSelectedAdvanceHistoryCsvBtn');
      if (exportSelectedAdvanceHistoryButton) {
        exportSelectedAdvanceHistoryButton.addEventListener('click', () => {
          confirmAdvanceHistoryCsvDownload(state.selectedWorkerId, state.selectedAdvanceHistoryMonth);
        });
      }

      const exportSalaryHistoryButton = document.getElementById('exportSalaryHistoryCsvBtn');
      if (exportSalaryHistoryButton) {
        exportSalaryHistoryButton.addEventListener('click', () => {
          confirmSalaryHistoryCsvDownload(state.selectedWorkerId);
        });
      }

      const exportSelectedSalaryHistoryButton = document.getElementById('exportSelectedSalaryHistoryCsvBtn');
      if (exportSelectedSalaryHistoryButton) {
        exportSelectedSalaryHistoryButton.addEventListener('click', () => {
          confirmSalaryHistoryCsvDownload(state.selectedWorkerId, state.selectedSalaryHistoryMonth);
        });
      }

      const monthPaymentMonthSelect = document.getElementById('monthPaymentMonthSelect');
      if (monthPaymentMonthSelect) {
        monthPaymentMonthSelect.addEventListener('change', event => {
          const currentMonth = new Date().toISOString().slice(0, 7);
          if (!event.target.value || event.target.value > currentMonth) {
            monthPaymentSelection = { workerId: state.selectedWorkerId, month: currentMonth };
            renderActiveView();
            showToast('Future months cannot be selected.');
            return;
          }
          monthPaymentSelection = { workerId: state.selectedWorkerId, month: event.target.value };
          renderActiveView();
        });
      }

      document.querySelectorAll('[data-pay-unpaid-month]').forEach(button => {
        button.addEventListener('click', () => {
          const month = button.getAttribute('data-pay-unpaid-month');
          if (!month) return;
          monthPaymentSelection = { workerId: state.selectedWorkerId, month };
          renderActiveView();
          document.getElementById('monthPaymentForm')?.scrollIntoView({ block: 'center' });
        });
      });

      const monthPaymentForm = document.getElementById('monthPaymentForm');
      if (monthPaymentForm) {
        const amountInput = document.getElementById('monthPaymentAmount');
        document.getElementById('monthPayFull')?.addEventListener('click', () => {
          amountInput.value = formatIndianAmount(amountInput.getAttribute('max'));
          amountInput.dispatchEvent(new Event('input', { bubbles: true }));
        });
        document.getElementById('monthPayHalf')?.addEventListener('click', () => {
          amountInput.value = formatIndianAmount(Math.floor(parseAmount(amountInput.getAttribute('max')) / 2));
          amountInput.dispatchEvent(new Event('input', { bubbles: true }));
        });

        const remainingBox = document.getElementById('monthPayRemaining');
        const monthPendingLimit = parseAmount(amountInput.getAttribute('max'));
        const updateMonthPayRemaining = () => {
          if (!remainingBox) return;
          const entered = parseAmount(amountInput.value);
          const remaining = Math.max(0, monthPendingLimit - entered);
          remainingBox.textContent = formatINR(remaining);
        };
        amountInput?.addEventListener('input', updateMonthPayRemaining);
        updateMonthPayRemaining();

        monthPaymentForm.addEventListener('submit', event => {
          event.preventDefault();
          const wid = state.selectedWorkerId;
          const w = getWorker(wid);
          const monthKey = monthPaymentSelection.workerId === wid
            ? monthPaymentSelection.month
            : new Date().toISOString().slice(0, 7);
          const period = state.salaryPeriods.find(p => p.workerId === wid && p.month === monthKey);
          if (!period) return;

          const fd = new FormData(monthPaymentForm);
          const amount = parseAmount(fd.get('amount'));
          const date = fd.get('date');
          const mode = fd.get('mode');
          const today = getLocalDateISO();
          const gross = period.earned + (period.bonus || 0);
          const pending = Math.max(0, gross - period.advances - (period.deductions || 0) - period.paid);

          if (!Number.isInteger(amount) || amount <= 0 || amount > pending) {
            showToast(`${t('err_overpay')} ${formatINR(pending)}`);
            return;
          }
          if (date.slice(0, 7) !== monthKey || date > today) {
            showToast('Payment date must belong to the selected month.');
            return;
          }
          setPaymentConfirmationPending(true);
          openModal(
            t('modal_confirm_pay_title'),
            `<div class="validation-box is-success payment-confirm-summary">
              <div class="payment-confirm-row"><span>${'Month'}</span><strong>${getPeriodTitle(period)}</strong></div>
              <div class="payment-confirm-row"><span>${'Payment Amount'}</span><strong>${formatINR(amount)}</strong></div>
              <div class="payment-confirm-row payment-confirm-total"><span>${'Remaining Balance'}</span><strong>${formatINR(pending - amount)}</strong></div>
            </div>
            <div class="payment-processing" id="monthPaymentProcessing" hidden role="status" aria-live="polite">
              <span id="monthPaymentProcessingText"></span>
              <div class="payment-processing-track" id="monthPaymentProcessingTrack" role="progressbar" aria-label="${'Payment save progress'}">
                <span class="payment-processing-fill"></span>
              </div>
            </div>`,
            `
              <button type="button" class="btn btn-secondary" id="cancelMonthPayment">${t('btn_cancel')}</button>
              <button type="button" class="btn btn-primary" id="confirmMonthPayment">${t('btn_confirm_and_save')}</button>
            `
          );

          document.getElementById('cancelMonthPayment').addEventListener('click', closeModal);
          const confirmButton = document.getElementById('confirmMonthPayment');
          const cancelButton = document.getElementById('cancelMonthPayment');
          const closeButton = document.getElementById('closeModalBtn');
          const processing = document.getElementById('monthPaymentProcessing');
          const processingText = document.getElementById('monthPaymentProcessingText');
          const processingTrack = document.getElementById('monthPaymentProcessingTrack');
          const formProcessing = document.getElementById('monthPaymentFormProcessing');
          const formProcessingText = document.getElementById('monthPaymentFormProcessingText');
          confirmButton.addEventListener('click', () => {
            setPaymentConfirmationPending(true);
            processing.hidden = false;
            processing.classList.remove('is-complete', 'is-error');
            processingText.textContent = 'Saving payment...';
            processingTrack.hidden = false;
            processingTrack.removeAttribute('aria-valuemin');
            processingTrack.removeAttribute('aria-valuemax');
            processingTrack.removeAttribute('aria-valuenow');
            processingTrack.setAttribute('aria-valuetext', processingText.textContent);
            formProcessing.hidden = false;
            formProcessing.classList.remove('is-complete', 'is-error');
            formProcessingText.textContent = processingText.textContent;
            confirmButton.textContent = 'Processing...';
            cancelButton.disabled = true;
            closeButton.disabled = true;

            window.setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => {
              const previousPaid = period.paid;
              const previousPaymentCount = state.payments.length;
              const previousActivityLogs = state.activityLogs.slice();
              const payment = {
                id: `PAY_${Date.now()}`,
                createdBy: getCurrentAdminActor(),
                workerId: wid,
                date,
                paidAt: new Date().toISOString(),
                amount,
                mode,
                upiRef: '',
                notes: 'Monthly salary payment',
                allocations: [{ month: period.month, monthLabel: period.monthLabel, amount }]
              };

              period.paid = (period.paid || 0) + amount;
              state.payments.push(payment);
              try {
                logActivity(`${getWorkerDisplayName(w)} (${wid}) — ${'Salary'} ${formatINR(amount)} · ${getPeriodTitle(period)} (${mode})`);
              } catch (error) {
                period.paid = previousPaid;
                state.payments.splice(previousPaymentCount);
                state.activityLogs = previousActivityLogs;
                processing.classList.add('is-error');
                processingText.textContent = 'Payment could not be saved. Please try again.';
                processingTrack.hidden = true;
                formProcessing.classList.add('is-error');
                formProcessingText.textContent = processingText.textContent;
                confirmButton.disabled = false;
                cancelButton.disabled = false;
                closeButton.disabled = false;
                confirmButton.textContent = t('btn_confirm_and_save');
                setPaymentConfirmationPending(false);
                throw error;
              }

              processing.classList.add('is-complete');
              processingText.textContent = 'Payment saved. Opening receipt...';
              formProcessing.classList.add('is-complete');
              formProcessingText.textContent = processingText.textContent;
              processingTrack.setAttribute('aria-valuemin', '0');
              processingTrack.setAttribute('aria-valuemax', '100');
              processingTrack.setAttribute('aria-valuenow', '100');
              processingTrack.removeAttribute('aria-valuetext');
              window.setTimeout(() => {
                closeModal();
                renderActiveView();
                openPaymentReceipt(payment);
              }, 350);
            })), 500);
            confirmButton.disabled = true;
          });
        });
      }

      document.querySelectorAll('[data-profile-month-pay]').forEach(btn => {
        btn.addEventListener('click', () => {
          const wid = btn.getAttribute('data-profile-month-pay');
          const monthKey = btn.getAttribute('data-profile-month');
          const monthPending = Number(btn.getAttribute('data-profile-month-pending')) || 0;
          const w = getWorker(wid);
          if (!w || monthPending <= 0) return;

          const period = state.salaryPeriods.find(p => p.workerId === wid && p.month === monthKey);
          if (!period) return;
          const today = getLocalDateISO();

          openModal(
            `${'Pay Selected Month'} — ${getWorkerDisplayName(w)}`,
            `
              <form id="profileMonthPaymentForm" class="form-grid">
                <div class="form-group full">
                  <label class="form-label">${t('lbl_pay_amt')}</label>
                  <input type="number" class="form-control" name="amount" min="1" max="${monthPending}" step="1" required placeholder="${'Month pending amount'}" />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_date')}</label>
                  <input type="date" class="form-control" name="date" min="${monthKey}-01" max="${today}" value="${today}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_pay_mode')}</label>
                  <select class="form-control" id="profileMonthPayMode" name="mode">
                    <option value="Cash">${t('mode_cash')}</option>
                    <option value="UPI">${t('mode_upi')}</option>
                  </select>
                </div>
                <div class="form-group full" id="profileMonthPayUpi" style="display:none;">
                  <label class="form-label">${t('lbl_upi_req')}</label>
                  <input type="text" class="form-control" name="upiRef" placeholder="UTR9823412" autocomplete="off" />
                </div>
              </form>
              <div class="validation-box is-success" style="margin-top:12px;">${'Pending for this month'}: <strong>${formatINR(monthPending)}</strong></div>
            `,
            `<button type="submit" form="profileMonthPaymentForm" class="btn btn-primary">${'Confirm Payment'}</button>`
          );

          const modeSelect = document.getElementById('profileMonthPayMode');
          const upiGroup = document.getElementById('profileMonthPayUpi');
          modeSelect.addEventListener('change', () => {
            upiGroup.style.display = modeSelect.value === 'UPI' ? '' : 'none';
          });

          document.getElementById('profileMonthPaymentForm').addEventListener('submit', event => {
            event.preventDefault();
            const fd = new FormData(event.currentTarget);
            const amount = parseAmount(fd.get('amount'));
            const date = fd.get('date');
            const mode = fd.get('mode');
            const upiRef = String(fd.get('upiRef') || '').trim();

            if (!Number.isInteger(amount) || amount <= 0 || amount > monthPending) {
              showToast(`${t('err_overpay')} ${formatINR(monthPending)}`);
              return;
            }
            if (date.slice(0, 7) !== monthKey || date > today) {
              showToast('Payment date must belong to the selected month.');
              return;
            }
            if (mode === 'UPI') {
              if (upiRef.length < 6 || upiRef.length > 15 || !/^[A-Za-z0-9]+$/.test(upiRef)) {
                showToast('Enter a valid UPI/UTR reference.');
                return;
              }
              if (state.payments.some(p => String(p.upiRef || '').toUpperCase() === upiRef.toUpperCase())) {
                showToast('This UPI/UTR reference is already used.');
                return;
              }
            }

            setPaymentConfirmationPending(true);
            openModal(
              t('modal_confirm_pay_title'),
              `<div class="validation-box is-success payment-confirm-summary">
                <div class="payment-confirm-row"><span>${'Selected Month'}</span><strong>${getPeriodTitle(period)}</strong></div>
                <div class="payment-confirm-row payment-confirm-total"><span>${'Payment Amount'}</span><strong>${formatINR(amount)}</strong></div>
              </div>`,
              `
                <button type="button" class="btn btn-secondary" id="cancelMonthPay">${t('btn_cancel')}</button>
                <button type="button" class="btn btn-primary" id="confirmMonthPay">${t('btn_confirm_and_save')}</button>
              `
            );

            document.getElementById('cancelMonthPay').addEventListener('click', closeModal);
            document.getElementById('confirmMonthPay').addEventListener('click', () => {
              period.paid = (period.paid || 0) + amount;
              const payment = {
                id: `PAY_${Date.now()}`,
                createdBy: getCurrentAdminActor(),
                workerId: wid,
                date,
                paidAt: new Date().toISOString(),
                amount,
                mode,
                upiRef: mode === 'UPI' ? upiRef.toUpperCase() : '',
                notes: 'Selected month payment',
                allocations: [{ month: period.month, monthLabel: period.monthLabel, amount }]
              };
              state.payments.push(payment);
              saveState();
              logActivity(`${getWorkerDisplayName(w)} (${wid}) — ${'Salary'} ${formatINR(amount)} · ${getPeriodTitle(period)} (${mode})`);
              closeModal();
              renderActiveView();
              openPaymentReceipt(payment);
              showToast(`${'Salary payment saved'} — ${formatINR(amount)}`);
            });
          });
        });
      });

      const profileMonthSelect = document.getElementById('profileMonthSelect');
      if (profileMonthSelect) {
        profileMonthSelect.addEventListener('change', event => {
          if (!event.target.value) return;
          const currentMonth = new Date().toISOString().slice(0, 7);
          if (event.target.value > currentMonth) {
            event.target.value = currentMonth;
            showToast('Future months cannot be selected.');
            return;
          }
          state.selectedProfileMonth = event.target.value;
          state.selectedProfileDate = event.target.value + '-01';
          renderActiveView();
        });
      }

      document.querySelectorAll('[data-view-ledger]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedLedgerWorkerId = btn.getAttribute('data-view-ledger');
          navigateTo('ledger');
        });
      });

      document.querySelectorAll('[data-pay-worker]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedPaymentWorkerId = btn.getAttribute('data-pay-worker');
          navigateTo('payments');
        });
      });

      document.querySelectorAll('[data-advance-worker]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedAdvanceWorkerId = btn.getAttribute('data-advance-worker');
          navigateTo('advances');
        });
      });

      document.querySelectorAll('[data-select-pay-worker]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.selectedPaymentWorkerId = btn.getAttribute('data-select-pay-worker');
          renderActiveView();
        });
      });

      const ledgerSelect = document.getElementById('ledgerWorkerSelect');
      if (ledgerSelect) {
        ledgerSelect.addEventListener('change', e => {
          state.selectedLedgerWorkerId = e.target.value;
          renderActiveView();
        });
      }

      const mobileSearch = document.getElementById('mobileWorkerSearch');
      if (mobileSearch) {
        mobileSearch.addEventListener('input', e => {
          state.searchQuery = e.target.value;
          renderActiveView();
          const el = document.getElementById('mobileWorkerSearch');
          if (el) {
            el.focus();
            el.setSelectionRange(el.value.length, el.value.length);
          }
        });
      }

      const statusFilter = document.getElementById('workerStatusFilter');
      if (statusFilter) {
        statusFilter.addEventListener('change', e => {
          state.workerFilter = e.target.value;
          renderActiveView();
        });
      }

      // Open Add Worker Modal / Bottom Sheet
      document.querySelectorAll('[data-action="open-add-worker"]').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextNum = state.workers.length + 1;
          const nextId = 'W' + String(nextNum).padStart(3, '0');
          const today = getLocalDateISO();

          openModal(
            `${t('modal_add_worker_title')} (${nextId})`,
            `
              <form id="addWorkerForm" class="form-grid">
                <div class="form-group full">
                  <label class="form-label">${t('lbl_full_name')}</label>
                  <input type="text" class="form-control" name="name" required minlength="2" placeholder="${'e.g. Sureshbhai Desai'}" />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_mobile_10')}</label>
                  <input type="tel" class="form-control" name="mobile" required maxlength="10" placeholder="9825012345" />
                </div>
                <div class="form-group full">
                  <label class="form-label">${t('lbl_worker_email')}</label>
                  <input type="email" class="form-control" name="email" required maxlength="254" autocomplete="email" placeholder="name@example.com" />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_wage_range')}</label>
                  <input type="number" class="form-control" name="dailyWage" min="100" max="50000" value="${state.settings.defaultDailyWage}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_join_date')}</label>
                  <input type="date" class="form-control" name="joiningDate" max="${today}" value="${today}" required />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_trade_notes')}</label>
                  <input type="text" class="form-control" name="notes" placeholder="${'e.g. Mason / Helper'}" />
                </div>
                <div class="form-group full" id="workerFormErrorBox"></div>
              </form>
            `,
            `<button type="submit" form="addWorkerForm" class="btn btn-primary">${t('btn_save_worker')} (${nextId})</button>`
          );

          document.getElementById('addWorkerForm').addEventListener('submit', async e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const name = fd.get('name').trim();
            const mobile = fd.get('mobile').trim();
            const email = fd.get('email').trim();
            const dailyWage = parseAmount(fd.get('dailyWage'));
            const errBox = document.getElementById('workerFormErrorBox');

            if (name.length < 2) {
              errBox.innerHTML = `<div class="validation-box is-error">${t('err_name_short')}</div>`;
              releasePendingFormSubmission(e.target);
              return;
            }
            if (!/^[6-9]\d{9}$/.test(mobile)) {
              errBox.innerHTML = `<div class="validation-box is-error">${t('err_mobile_invalid')}</div>`;
              releasePendingFormSubmission(e.target);
              return;
            }
            if (state.workers.some(w => w.mobile === mobile)) {
              errBox.innerHTML = `<div class="validation-box is-error">${t('err_mobile_dup')}</div>`;
              releasePendingFormSubmission(e.target);
              return;
            }
            if (isDuplicateWorkerEmail(email)) {
              errBox.innerHTML = `<div class="validation-box is-error">${t('err_email_dup')}</div>`;
              releasePendingFormSubmission(e.target);
              return;
            }
            if (!Number.isFinite(dailyWage) || dailyWage < 100 || dailyWage > 50000) {
              errBox.innerHTML = `<div class="validation-box is-error">${t('err_wage_invalid')}</div>`;
              releasePendingFormSubmission(e.target);
              return;
            }

            const newWorker = {
              id: nextId,
              name,
              mobile,
              email,
              joiningDate: fd.get('joiningDate'),
              dailyWage,
              status: 'ACTIVE',
              notes: fd.get('notes').trim()
            };
            const previousState = JSON.parse(JSON.stringify(state));
            state.workers.push(newWorker);
            if (!state.selectedWorkerId) state.selectedWorkerId = nextId;
            if (!state.selectedAdvanceHistoryWorkerId) state.selectedAdvanceHistoryWorkerId = nextId;
            if (!state.selectedSalaryHistoryWorkerId) state.selectedSalaryHistoryWorkerId = nextId;
            if (!state.selectedLedgerWorkerId) state.selectedLedgerWorkerId = nextId;
            if (!state.selectedPaymentWorkerId) state.selectedPaymentWorkerId = nextId;
            if (!state.selectedAdvanceWorkerId) state.selectedAdvanceWorkerId = nextId;
            getOrCreateSalaryPeriod(nextId, today.slice(0, 7));
            const saved = await logActivity(`${nextId} (${name}) — ${formatINR(dailyWage)}`);
            if (!saved) {
              state = previousState;
              errBox.textContent = 'Worker was not saved. Check sync status and retry.';
              releasePendingFormSubmission(e.target);
              return;
            }
            closeModal();
            renderActiveView();
            showToast(`${nextId} — ${t('btn_save')}`);
          });
        });
      });

      // Edit Worker
      document.querySelectorAll('[data-edit-worker]').forEach(btn => {
        btn.addEventListener('click', () => {
          const w = getWorker(btn.getAttribute('data-edit-worker'));
          openModal(
            `${t('modal_edit_worker_title')} — ${w.id}`,
            `
              <form id="editWorkerForm" class="form-grid">
                <div class="form-group full">
                  <label class="form-label">${t('lbl_full_name')}</label>
                  <input type="text" class="form-control" name="name" value="${getWorkerDisplayName(w)}" required minlength="2" />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_mobile_10')}</label>
                  <input type="tel" class="form-control" name="mobile" value="${w.mobile}" maxlength="10" required />
                </div>
                <div class="form-group full">
                  <label class="form-label">${t('lbl_worker_email')}</label>
                  <input type="email" class="form-control" name="email" required maxlength="254" autocomplete="email" placeholder="name@example.com" />
                </div>
                <div class="form-group">
                  <label class="form-label">${t('lbl_wage_range')}</label>
                  <input type="number" class="form-control" name="dailyWage" min="100" max="50000" value="${w.dailyWage}" required />
                </div>
                <div class="form-group full">
                  <label class="form-label">${t('lbl_trade_notes')}</label>
                  <input type="text" class="form-control" name="notes" value="${w.notes || ''}" />
                </div>
                <div class="form-group full" id="editWorkerErrorBox"></div>
              </form>
            `,
            `<button type="submit" form="editWorkerForm" class="btn btn-primary">${t('btn_update_worker')}</button>`
          );

          const editEmailInput = document.querySelector('#editWorkerForm [name="email"]');
          editEmailInput.value = w.email || '';
          updateFormSubmitAvailability(document.getElementById('editWorkerForm'));

          document.getElementById('editWorkerForm').addEventListener('submit', e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            const name = fd.get('name').trim();
            const mobile = fd.get('mobile').trim();
            const email = fd.get('email').trim();
            const dailyWage = parseAmount(fd.get('dailyWage'));
            const errBox = document.getElementById('editWorkerErrorBox');

            if (!/^[6-9]\d{9}$/.test(mobile)) {
              errBox.innerHTML = `<div class="validation-box is-error">${t('err_mobile_invalid')}</div>`;
              releasePendingFormSubmission(e.target);
              return;
            }
            if (state.workers.some(other => other.id !== w.id && other.mobile === mobile)) {
              errBox.innerHTML = `<div class="validation-box is-error">${t('err_mobile_dup')}</div>`;
              releasePendingFormSubmission(e.target);
              return;
            }
            if (isDuplicateWorkerEmail(email, w.id)) {
              errBox.innerHTML = `<div class="validation-box is-error">${t('err_email_dup')}</div>`;
              releasePendingFormSubmission(e.target);
              return;
            }
            if (!Number.isFinite(dailyWage) || dailyWage < 100 || dailyWage > 50000) {
              errBox.innerHTML = `<div class="validation-box is-error">${t('err_wage_invalid')}</div>`;
              releasePendingFormSubmission(e.target);
              return;
            }

            w.name = name;
            w.mobile = mobile;
            w.email = email;
            w.dailyWage = dailyWage;
            w.notes = fd.get('notes').trim();
            logActivity(`${w.id} (${name}) updated`);
            closeModal();
            renderActiveView();
            showToast(t('btn_update_worker'));
          });
        });
      });

      // Archive / Restore Worker
      document.querySelectorAll('[data-toggle-archive]').forEach(btn => {
        btn.addEventListener('click', () => {
          const w = getWorker(btn.getAttribute('data-toggle-archive'));
          const fin = getWorkerFinancials(w.id);
          const isArchiving = w.status === 'ACTIVE';
          const balanceWarning = isArchiving && fin.netBalance !== 0
            ? (fin.netBalance < 0
              ? `${getWorkerDisplayName(w)} (${w.id}) — ${t('profile_adv_deficit')}: ${formatINR(fin.netBalance)}.`
              : `${getWorkerDisplayName(w)} (${w.id}) — ${t('profile_payable_due')}: ${formatINR(fin.netBalance)}.`)
            : '';
          const confirmMessage = isArchiving
            ? `Archive ${getWorkerDisplayName(w)} (${w.id})?`
            : `Restore ${getWorkerDisplayName(w)} (${w.id})?`;
          openModal(
            isArchiving
              ? 'Confirm Worker Archive'
              : 'Confirm Worker Restore',
            `
              <div class="validation-box ${balanceWarning ? 'is-warning' : 'is-info'}">
                ${balanceWarning || confirmMessage}
              </div>
            `,
            `
              <button type="button" class="btn btn-secondary" id="cancelArchBtn">${t('btn_cancel')}</button>
              <button type="button" class="btn ${isArchiving ? 'btn-danger' : 'btn-primary'}" id="confirmArchBtn">${isArchiving ? t('btn_archive') : t('btn_restore')}</button>
            `
          );
          document.getElementById('cancelArchBtn').addEventListener('click', closeModal);
          document.getElementById('confirmArchBtn').addEventListener('click', () => {
            w.status = isArchiving ? 'ARCHIVED' : 'ACTIVE';
            logActivity(`${getWorkerDisplayName(w)} (${w.id}) — ${w.status === 'ACTIVE' ? t('meta_active') : t('meta_archived')}`);
            closeModal();
            renderActiveView();
          });
        });
      });

      // Attendance Controls
      const attDateInp = document.getElementById('attendanceDateInput');
      if (attDateInp) {
        attDateInp.addEventListener('change', e => {
          const todayISO = getLocalDateISO();
          const attendanceStartDate = getAttendanceStartDate();
          if (!e.target.value || e.target.value > todayISO || e.target.value < attendanceStartDate) {
            e.target.value = state.selectedAttendanceDate;
            showToast('Select a date from the earliest available attendance date through today.');
            return;
          }
          state.selectedAttendanceDate = e.target.value;
          attendanceDateWasManuallyChanged = state.selectedAttendanceDate !== todayISO;
          saveState();
          renderActiveView();
        });
      }

      const bulkPresentBtn = document.getElementById('bulkPresentBtn');
      if (bulkPresentBtn) {
        bulkPresentBtn.addEventListener('click', () => {
          if (bulkPresentBtn.disabled) return;
          const date = state.selectedAttendanceDate;
          if (isAttendanceDateReadOnly(date)) {
            showToast(t('att_submitted_readonly'));
            return;
          }
          if (isDuplicateAttendanceAction(`bulk:${date}`)) return;
          bulkPresentBtn.disabled = true;
          const monthKey = date.slice(0, 7);
          const actor = getCurrentAdminActor();
          state.workers.filter(w => w.status === 'ACTIVE').forEach(w => {
            if (date < w.joiningDate) return;
            const key = `${date}_${w.id}`;
            const period = getOrCreateSalaryPeriod(w.id, monthKey);
            if (period.locked) return;
            const prevStatus = state.attendance[key] || null;
            const prevWage = getAttendanceWageForStatus(w, prevStatus);
            const nextWage = getAttendanceWageForStatus(w, 'PRESENT');
            state.attendance[key] = 'PRESENT';
            state.attendanceActors[key] = actor;
            period.earned = Math.max(0, period.earned + (nextWage - prevWage));
          });
          delete state.attendanceDraftSaves[date];
          saveState();
          logActivity(`${t('btn_all_present')} (${formatDateIN(date)})`);
          renderActiveView();
          showToast(t('btn_all_present'));
          if (isAttendanceAutoSaveDue(date)) autoSubmitAttendance(date);
        });
      }

      const saveAttendanceBtn = document.getElementById('saveAttendanceBtn');
      if (saveAttendanceBtn) {
        saveAttendanceBtn.addEventListener('click', () => {
          if (saveAttendanceBtn.disabled) return;
          const date = state.selectedAttendanceDate;
          if (isAttendanceDateReadOnly(date)) return;

          saveAttendanceDraft(date);
          renderActiveView();
          showToast(t('att_save_success'));
          if (isAttendanceAutoSaveDue(date)) autoSubmitAttendance(date);
        });
      }

      document.querySelectorAll('[data-att-worker]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (btn.disabled) return;
          const wid = btn.getAttribute('data-att-worker');
          const nextStatus = btn.getAttribute('data-status');
          const date = state.selectedAttendanceDate;
          if (isAttendanceDateReadOnly(date)) {
            showToast(t('att_submitted_readonly'));
            return;
          }
          const w = getWorker(wid);

          if (date < w.joiningDate) return;
          if (isDuplicateAttendanceAction(`${date}:${wid}`)) return;
          btn.disabled = true;

          const monthKey = date.slice(0, 7);
          const period = getOrCreateSalaryPeriod(wid, monthKey);
          if (period.locked) {
            showToast(t('att_locked_warn'));
            return;
          }

          const key = `${date}_${wid}`;
          const prevStatus = state.attendance[key] || null;
          const prevWage = getAttendanceWageForStatus(w, prevStatus);
          if (prevStatus === nextStatus) {
            delete state.attendance[key];
            delete state.attendanceActors[key];
            period.earned = Math.max(0, period.earned - prevWage);
          } else {
            const nextWage = getAttendanceWageForStatus(w, nextStatus);
            const delta = nextWage - prevWage;

            const beforeFin = getWorkerFinancials(wid);
            state.attendance[key] = nextStatus;
            state.attendanceActors[key] = getCurrentAdminActor();
            period.earned = Math.max(0, period.earned + delta);
            const afterFin = getWorkerFinancials(wid);

            if (beforeFin.netBalance < 0 && delta > 0) {
              showToast(`${getWorkerDisplayName(w)}: ${formatINR(delta)} (${formatSignedINR(afterFin.netBalance)})`);
            }
          }
          delete state.attendanceDraftSaves[date];
          saveState();
          const statusText = nextStatus === 'PRESENT'
            ? t('st_present')
            : nextStatus === 'HALF_DAY'
              ? t('st_half')
              : nextStatus === 'ABSENT'
                ? t('st_absent')
                : t('st_holiday');
          logActivity(`${getWorkerDisplayName(w)} (${wid}) — ${statusText} (${formatDateIN(date)})`);
          renderActiveView();
          if (isAttendanceAutoSaveDue(date)) autoSubmitAttendance(date);
          document.querySelectorAll('[data-att-worker]').forEach(statusButton => {
            if (statusButton.getAttribute('data-att-worker') !== wid ||
                statusButton.getAttribute('data-status') !== nextStatus) return;
            statusButton.classList.add('is-switching');
            statusButton.addEventListener('animationend', () => {
              statusButton.classList.remove('is-switching');
            }, { once: true });
          });
        });
      });

      // Advances Form & Minus-Balance Confirmation
      const advanceForm = document.getElementById('advanceForm');
      if (advanceForm) {
        const advWorkerSelect = document.getElementById('advWorkerSelect');
        const advAmountInput = document.getElementById('advAmountInput');
        const advDateInput = document.getElementById('advDateInput');
        const advModeSelect = document.getElementById('advModeSelect');
        const advRefInput = document.getElementById('advRefInput');
        const advRefLabel = document.getElementById('advRefLabel');
        const advRefGroup = document.getElementById('advRefGroup');
        const advContextBox = document.getElementById('advWorkerLiveContext');
        const advFeedbackBox = document.getElementById('advValidationFeedback');
        const saveAdvanceBtn = document.getElementById('saveAdvanceBtn');
        let activeAdvanceWorkerId = advWorkerSelect.value;

        const validateAdvanceState = () => {
          const wid = advWorkerSelect.value;
          state.selectedAdvanceWorkerId = wid;
          const historyButton = document.getElementById('advanceHistoryFromFormBtn');
          if (historyButton) {
            historyButton.setAttribute('data-profile-advance-history', wid);
            const hasHistory = state.advances.some(entry => entry.workerId === wid);
            historyButton.disabled = !hasHistory;
            if (hasHistory) historyButton.removeAttribute('title');
            else historyButton.title = 'No advance history available yet';
          }
          const w = getWorker(wid);
          const fin = getWorkerFinancials(wid);
          const currentNet = fin.netBalance;
          const bufferDays = Number(state.settings.maxOverAdvanceDays) || 10;
          const maxOverAdvanceLimit = w.dailyWage * bufferDays;
          const maxAllowedAdvance = Math.max(0, currentNet + maxOverAdvanceLimit);

          const isUpi = advModeSelect.value === 'UPI';
          advRefLabel.textContent = isUpi ? t('lbl_upi_req') : t('lbl_ref_opt');
          if (advRefGroup) advRefGroup.style.display = isUpi ? '' : 'none';
          advRefInput.disabled = !isUpi;
          if (!isUpi) {
            advRefInput.value = '';
            advRefInput.classList.remove('is-invalid');
          }
          if (isUpi && advRefInput.value.trim() === '' && advFeedbackBox) {
            advFeedbackBox.innerHTML = `<div class="validation-box is-info">${'UPI selected: UPI transaction ID is required.'}</div>`;
          }

          const netTone = currentNet < 0 ? 'var(--warning)' : 'var(--accent-primary)';
          advContextBox.innerHTML = `
            <div style="background:var(--bg-subtle);border:1px solid var(--border-color);border-radius:10px;padding:11px 13px;font-size:0.8rem;display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;justify-content:space-between;">
                <span>${t('lbl_curr_net')}:</span>
                <strong style="color:${netTone};">${formatSignedINR(currentNet)}</strong>
              </div>
              <div style="display:flex;justify-content:space-between;color:var(--text-muted);font-size:0.75rem;">
                <span>${t('lbl_max_adv_cap')} (${bufferDays}d):</span>
                <strong>${formatINR(maxAllowedAdvance)}</strong>
              </div>
            </div>
          `;

          const selectedDate = advDateInput.value;
          const todayISO = getLocalDateISO();
          const currentMonthStart = todayISO.slice(0, 7) + '-01';
          if (selectedDate > todayISO || selectedDate < w.joiningDate || selectedDate < currentMonthStart) {
            advFeedbackBox.innerHTML = `<div class="validation-box is-error">${t('not_joined')}</div>`;
            saveAdvanceBtn.disabled = true;
            return { valid: false };
          }

          const monthKey = selectedDate.slice(0, 7);
          const targetPeriod = state.salaryPeriods.find(p => p.workerId === wid && p.month === monthKey);
          if (targetPeriod && targetPeriod.locked) {
            advFeedbackBox.innerHTML = `<div class="validation-box is-error">${t('att_locked_warn')}</div>`;
            saveAdvanceBtn.disabled = true;
            return { valid: false };
          }

          const raw = advAmountInput.value.trim();
          if (!raw) {
            advAmountInput.classList.remove('is-invalid');
            if (isUpi) {
              advFeedbackBox.innerHTML = `<div class="validation-box is-info">${'UPI selected: UPI transaction ID is required.'}</div>`;
            } else {
              advFeedbackBox.innerHTML = '';
            }
            saveAdvanceBtn.disabled = true;
            return { valid: false };
          }

          const amt = parseAmount(raw);
          if (!Number.isFinite(amt) || amt <= 0) {
            advAmountInput.classList.add('is-invalid');
            saveAdvanceBtn.disabled = true;
            return { valid: false };
          }

          if (amt > maxAllowedAdvance) {
            advAmountInput.classList.add('is-invalid');
            advFeedbackBox.innerHTML = `
              <div class="validation-box is-error">
                <span><strong>${t('err_adv_over')} ${formatINR(maxAllowedAdvance)}</strong></span>
              </div>
            `;
            saveAdvanceBtn.disabled = true;
            return { valid: false };
          }

          if (isUpi && !isValidUpiReference(advRefInput.value)) {
            advRefInput.classList.add('is-invalid');
            advFeedbackBox.innerHTML = `<div class="validation-box is-error">${t('err_upi_min')}</div>`;
            saveAdvanceBtn.disabled = true;
            return { valid: false };
          }
          if (isUpi && isDuplicateUpiReference(advRefInput.value)) {
            advRefInput.classList.add('is-invalid');
            advFeedbackBox.innerHTML = `<div class="validation-box is-error">${t('err_upi_dup')}</div>`;
            saveAdvanceBtn.disabled = true;
            return { valid: false };
          }
          advRefInput.classList.remove('is-invalid');
          advAmountInput.classList.remove('is-invalid');

          const projectedNet = currentNet - amt;

          if (projectedNet < 0) {
            advFeedbackBox.innerHTML = `
              <div class="validation-box is-warning">
                <span><strong>${t('warn_adv_minus')} ${formatINR(projectedNet)}</strong></span>
              </div>
            `;
          } else {
            advFeedbackBox.innerHTML = `
              <div class="validation-box is-success">
                <span>${t('ok_adv_valid')} <strong>${formatSignedINR(projectedNet)}</strong></span>
              </div>
            `;
          }

          saveAdvanceBtn.disabled = false;
          return { valid: true, projectedNet, amt, wid };
        };

        document.querySelectorAll('.quick-adv-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            advAmountInput.value = formatIndianAmount(btn.getAttribute('data-amt'));
            advAmountInput.dispatchEvent(new Event('input', { bubbles: true }));
          });
        });

        advWorkerSelect.addEventListener('change', () => {
          captureAdvanceDraft(activeAdvanceWorkerId);
          activeAdvanceWorkerId = advWorkerSelect.value;
          restoreAdvanceDraft();
          validateAdvanceState();
        });
        advAmountInput.addEventListener('input', validateAdvanceState);
        advDateInput.addEventListener('change', validateAdvanceState);
        advModeSelect.addEventListener('change', validateAdvanceState);
        advRefInput.addEventListener('input', validateAdvanceState);
        validateAdvanceState();

        advanceForm.addEventListener('submit', e => {
          e.preventDefault();
          const check = validateAdvanceState();
          if (!check.valid) return;

          const fd = new FormData(e.target);
          const wid = fd.get('workerId');
          const amt = parseAmount(fd.get('amount'));
          const date = fd.get('date');
          const mode = fd.get('mode');
          const ref = String(fd.get('ref') || '').trim();
          const reason = fd.get('reason').trim();
          const w = getWorker(wid);
          const today = getLocalDateISO();
          const currentMonthStart = today.slice(0, 7) + '-01';
          if (date > today || date < currentMonthStart || date < w.joiningDate) {
            showToast(t('not_joined'));
            return;
          }

          const commitAdvance = () => {
            delete state.advanceDraftByWorker[wid];
            state.advances.unshift({
              id: 'ADV_' + Date.now(),
              createdBy: getCurrentAdminActor(),
              workerId: wid,
              date,
              amount: amt,
              mode,
              ref,
              reason,
              deducted: true
            });

            const monthKey = date.slice(0, 7);
            const targetPeriod = getOrCreateSalaryPeriod(wid, monthKey);
            targetPeriod.advances += amt;

            const updatedFin = getWorkerFinancials(wid);
            logActivity(`${getWorkerDisplayName(w)} (${wid}) — ${t('nav_advances')} ${formatINR(amt)} (${formatSignedINR(updatedFin.netBalance)})`);
            closeModal();
            renderActiveView(false);
            showToast(`${t('btn_save_adv')} (${formatINR(amt)})`);
          };

          if (check.projectedNet < 0) {
            openModal(
              t('modal_confirm_minus_title'),
              `
                <div class="validation-box is-warning">
                  <span>${t('warn_adv_minus')} <strong>${formatINR(check.projectedNet)}</strong></span>
                </div>
              `,
              `
                <button type="button" class="btn btn-secondary" id="cancelMinusAdv">${t('btn_cancel')}</button>
                <button type="button" class="btn btn-primary" id="confirmMinusAdv">${t('btn_confirm_issue_adv')}</button>
              `
            );
            document.getElementById('cancelMinusAdv').addEventListener('click', closeModal);
            document.getElementById('confirmMinusAdv').addEventListener('click', commitAdvance);
          } else {
            commitAdvance();
          }
        });
      }

      // Salary Month Selector, Bonus & Lock/Reopen
      const salMonthSel = document.getElementById('salaryMonthSelect');
      if (salMonthSel) {
        salMonthSel.addEventListener('change', e => {
          state.selectedSalaryMonth = e.target.value;
          renderActiveView();
        });
      }

      document.querySelectorAll('[data-edit-bonus]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = state.salaryPeriods.find(item => item.id === btn.getAttribute('data-edit-bonus'));
          if (!p || p.locked) return;
          const w = getWorker(p.workerId);
          openModal(
            `${t('btn_bonus')} — ${getWorkerDisplayName(w)} (${getPeriodTitle(p)})`,
            `
              <form id="bonusForm" class="form-grid">
                <div class="form-group full">
                  <label class="form-label">${t('btn_bonus')} (₹)</label>
                  <input type="number" class="form-control" name="bonus" min="0" max="100000" value="${p.bonus || 0}" required />
                </div>
              </form>
            `,
            `<button type="submit" form="bonusForm" class="btn btn-primary">${t('btn_save')}</button>`
          );
          document.getElementById('bonusForm').addEventListener('submit', e => {
            e.preventDefault();
            const val = parseAmount(new FormData(e.target).get('bonus'));
            p.bonus = Math.min(100000, Math.max(0, val));
            logActivity(`BONUS: ${p.workerId} (${getPeriodTitle(p)}) — ${formatINR(p.bonus)}`);
            closeModal();
            renderActiveView();
            showToast(t('btn_save'));
          });
        });
      });

      document.querySelectorAll('[data-toggle-lock]').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = state.salaryPeriods.find(item => item.id === btn.getAttribute('data-toggle-lock'));
          if (!p) return;
          if (p.locked) {
            openModal(
              t('btn_reopen'),
              `
                <form id="reopenForm" class="form-grid">
                  <div class="form-group full">
                    <label class="form-label">${t('lbl_reason_opt')} *</label>
                    <input type="text" class="form-control" name="reason" required minlength="3" />
                  </div>
                </form>
              `,
              `<button type="submit" form="reopenForm" class="btn btn-primary">${t('btn_reopen')}</button>`
            );
            document.getElementById('reopenForm').addEventListener('submit', e => {
              e.preventDefault();
              const reason = new FormData(e.target).get('reason').trim();
              p.locked = false;
              logActivity(`REOPEN: ${getPeriodTitle(p)} (${p.workerId}) — ${reason}`);
              closeModal();
              renderActiveView();
            });
          } else {
            p.locked = true;
            logActivity(`LOCK: ${getPeriodTitle(p)} (${p.workerId})`);
            renderActiveView();
            showToast(t('st_locked'));
          }
        });
      });

      // STRICT OVERPAYMENT, MINUS-BALANCE BLOCK & MANDATORY UPI VALIDATION IN PAYMENTS
      const paymentForm = document.getElementById('paymentForm');
      if (paymentForm) {
        const payWorkerSelect = document.getElementById('payWorkerSelect');
        const payAmountInput = document.getElementById('payAmountInput');
        const payDateInput = document.getElementById('payDateInput');
        const payModeSelect = document.getElementById('payModeSelect');
        const payUpiInput = document.getElementById('payUpiInput');
        const payUpiLabel = document.getElementById('payUpiLabel');
        const payUpiRefGroup = document.getElementById('payUpiRefGroup');
        const payUpiFeedback = document.getElementById('payUpiFeedback');
        const breakdownBox = document.getElementById('payableBreakdownBox');
        const quickPayRow = document.getElementById('quickPayFillRow');
        const feedbackBox = document.getElementById('payValidationFeedback');
        const submitPayBtn = document.getElementById('submitPayBtn');

        const validatePaymentState = () => {
          const wid = payWorkerSelect.value;
          const w = getWorker(wid);
          const fin = getWorkerFinancials(wid);
          const maxPayable = fin.totalOutstanding;
          const unpaidMonths = fin.breakdown.filter(m => m.pending > 0);

          const isUpi = payModeSelect.value === 'UPI';
          payUpiLabel.textContent = isUpi ? t('lbl_upi_req') : t('lbl_ref_opt');
          if (payUpiRefGroup) {
            payUpiRefGroup.style.display = isUpi ? '' : 'none';
          }
          payUpiInput.disabled = !isUpi;
          if (!isUpi) {
            payUpiInput.value = '';
            payUpiInput.classList.remove('is-invalid');
            if (payUpiFeedback) payUpiFeedback.innerHTML = '';
          }
          if (isUpi && payUpiInput.value.trim() === '' && payUpiFeedback) {
            payUpiFeedback.innerHTML = `<div class="validation-box is-info">${'UPI selected: UPI/UTR transaction ID is required.'}</div>`;
          }

          if (fin.netBalance < 0) {
            breakdownBox.innerHTML = `
              <div class="validation-box is-warning">
                <span><strong>${t('pay_blocked_minus')} ${formatINR(fin.netBalance)}</strong></span>
              </div>
            `;
            quickPayRow.innerHTML = '';
            payAmountInput.value = '';
            payAmountInput.disabled = true;
            payAmountInput.classList.remove('is-invalid');
            feedbackBox.innerHTML = '';
            submitPayBtn.disabled = true;
            return { valid: false, maxPayable: 0 };
          }

          if (maxPayable <= 0) {
            breakdownBox.innerHTML = `
              <div class="validation-box is-success">
                <span>${t('pay_settled_all')}</span>
              </div>
            `;
            quickPayRow.innerHTML = '';
            payAmountInput.value = '';
            payAmountInput.disabled = true;
            payAmountInput.classList.remove('is-invalid');
            feedbackBox.innerHTML = '';
            submitPayBtn.disabled = true;
            return { valid: false, maxPayable: 0 };
          }

          payAmountInput.disabled = false;
          payAmountInput.setAttribute('max', String(maxPayable));

          const monthSummary = unpaidMonths
            .map(m => `${getPeriodTitle(m)}: <strong>${formatINR(m.pending)}</strong>`)
            .join(' + ');

          breakdownBox.innerHTML = `
            <div style="background:var(--bg-subtle);border:1px solid var(--border-color);border-radius:10px;padding:11px 13px;font-size:0.81rem;display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="color:var(--text-secondary);font-weight:600;">${t('lbl_max_payable')}</span>
                <strong style="font-size:0.98rem;color:var(--accent-primary);">${formatINR(maxPayable)}</strong>
              </div>
              <div style="color:var(--text-muted);font-size:0.76rem;">${monthSummary}</div>
            </div>
          `;

          const halfAmt = Math.floor(maxPayable / 2);
          quickPayRow.innerHTML = `
            <button type="button" class="btn btn-sm btn-secondary" id="fillFullPendingBtn" style="flex:1;">${t('btn_pay_full')} (${formatINR(maxPayable)})</button>
            ${halfAmt >= 1 ? `<button type="button" class="btn btn-sm btn-secondary" id="fillHalfPendingBtn" style="flex:1;">${t('btn_pay_half')} (${formatINR(halfAmt)})</button>` : ''}
          `;

          document.getElementById('fillFullPendingBtn').addEventListener('click', () => {
            payAmountInput.value = formatIndianAmount(maxPayable);
            payAmountInput.dispatchEvent(new Event('input', { bubbles: true }));
          });
          const halfBtn = document.getElementById('fillHalfPendingBtn');
          if (halfBtn) {
            halfBtn.addEventListener('click', () => {
              payAmountInput.value = formatIndianAmount(halfAmt);
              payAmountInput.dispatchEvent(new Event('input', { bubbles: true }));
            });
          }

          const payDate = payDateInput.value;
          const todayISO = getLocalDateISO();
          if (payDate > todayISO || payDate < w.joiningDate) {
            feedbackBox.innerHTML = `<div class="validation-box is-error">${t('not_joined')}</div>`;
            submitPayBtn.disabled = true;
            return { valid: false, maxPayable };
          }

          const rawVal = payAmountInput.value.trim();
          if (!rawVal) {
            payAmountInput.classList.remove('is-invalid');
            feedbackBox.innerHTML = '';
            submitPayBtn.disabled = true;
            return { valid: false, maxPayable };
          }

          const entered = parseAmount(rawVal);
          if (!Number.isFinite(entered) || entered <= 0) {
            payAmountInput.classList.add('is-invalid');
            submitPayBtn.disabled = true;
            return { valid: false, maxPayable };
          }
          if (!Number.isInteger(entered)) {
            payAmountInput.classList.add('is-invalid');
            feedbackBox.innerHTML = `<div class="validation-box is-error">${'Enter salary amount as a whole rupee value.'}</div>`;
            submitPayBtn.disabled = true;
            return { valid: false, maxPayable };
          }

          if (entered > maxPayable) {
            payAmountInput.classList.add('is-invalid');
            feedbackBox.innerHTML = `
              <div class="validation-box is-error">
                <span><strong>${t('err_overpay')} ${formatINR(maxPayable)}</strong></span>
              </div>
            `;
            submitPayBtn.disabled = true;
            return { valid: false, maxPayable };
          }

          const upiValue = payUpiInput.value.trim();
          if (isUpi && upiValue === '') {
            payUpiInput.classList.remove('is-invalid');
            if (payUpiFeedback) payUpiFeedback.innerHTML = '';
            feedbackBox.innerHTML = '';
            submitPayBtn.disabled = true;
            return { valid: false, maxPayable };
          }
          if (isUpi && !isValidUpiReference(upiValue)) {
            payUpiInput.classList.add('is-invalid');
            if (payUpiFeedback) payUpiFeedback.innerHTML = `<div class="validation-box is-error">${t('err_upi_min')}</div>`;
            feedbackBox.innerHTML = '';
            submitPayBtn.disabled = true;
            return { valid: false, maxPayable };
          }
          payUpiInput.classList.remove('is-invalid');
          if (payUpiFeedback) payUpiFeedback.innerHTML = '';

          if (isUpi) {
            if (isDuplicateUpiReference(upiValue)) {
              payUpiInput.classList.add('is-invalid');
              if (payUpiFeedback) payUpiFeedback.innerHTML = `<div class="validation-box is-error">${t('err_upi_dup')}</div>`;
              feedbackBox.innerHTML = '';
              submitPayBtn.disabled = true;
              return { valid: false, maxPayable };
            }
          }

          payUpiInput.classList.remove('is-invalid');
          payAmountInput.classList.remove('is-invalid');
          const remAfter = maxPayable - entered;
          feedbackBox.innerHTML = `
            <div class="validation-box is-success">
              <span>${t('ok_pay_valid')} <strong>${formatINR(remAfter)}</strong></span>
            </div>
          `;
          submitPayBtn.disabled = false;
          return { valid: true, maxPayable, entered };
        };

        payWorkerSelect.addEventListener('change', () => {
          state.selectedPaymentWorkerId = payWorkerSelect.value;
          payAmountInput.value = '';
          payAmountInput.setCustomValidity('');
          validatePaymentState();
        });
        payAmountInput.addEventListener('input', validatePaymentState);
        payDateInput.addEventListener('change', validatePaymentState);
        payModeSelect.addEventListener('change', validatePaymentState);
        payUpiInput.addEventListener('input', validatePaymentState);
        validatePaymentState();

        paymentForm.addEventListener('submit', e => {
          e.preventDefault();
          const check = validatePaymentState();
          if (!check.valid) return;

          const fd = new FormData(e.target);
          const wid = fd.get('workerId');
          const amt = parseAmount(fd.get('amount'));
          const date = fd.get('date');
          const mode = fd.get('mode');
          const upiRef = fd.get('upiRef').trim();
          const notes = fd.get('notes').trim();
          const w = getWorker(wid);
          const fin = getWorkerFinancials(wid);

          if (amt <= 0 || amt > fin.totalOutstanding) {
            showToast(`${t('err_overpay')} ${formatINR(fin.totalOutstanding)}`);
            return;
          }

          if (w.status !== 'ACTIVE') {
            showToast('Salary cannot be paid to an archived worker.');
            return;
          }

          if (date > getLocalDateISO() || date < w.joiningDate) {
            showToast(t('not_joined'));
            return;
          }

          if (mode === 'UPI') {
            if (!isValidUpiReference(upiRef)) {
              showToast(t('err_upi_min'));
              return;
            }
            if (isDuplicateUpiReference(upiRef)) {
              showToast(t('err_upi_dup'));
              return;
            }
          }

          setPaymentConfirmationPending(true);
          openModal(
            t('modal_confirm_pay_title'),
            `
              <div style="display:flex;flex-direction:column;gap:10px;font-size:0.88rem;">
                <p>${t('modal_confirm_pay_desc')}</p>
                <div style="background:var(--bg-subtle);padding:12px;border-radius:10px;display:flex;flex-direction:column;gap:6px;">
                  <div><strong>${t('th_worker')}:</strong> ${getWorkerDisplayName(w)} (${w.id})</div>
                  <div><strong>${t('lbl_max_payable')}</strong> ${formatINR(fin.totalOutstanding)}</div>
                  <div><strong>${t('lbl_pay_amt')}:</strong> <span style="color:var(--success);font-weight:700;">${formatINR(amt)}</span> (${mode === 'Cash' ? t('mode_cash') : t('mode_upi')})</div>
                  <div><strong>${t('th_closing_net')}:</strong> ${formatINR(fin.totalOutstanding - amt)}</div>
                </div>
              </div>
            `,
            `
              <button type="button" class="btn btn-secondary" id="cancelPayConfirm">${t('btn_cancel')}</button>
              <button type="button" class="btn btn-primary" id="confirmPayBtn">${t('btn_confirm_and_save')}</button>
            `
          );

          document.getElementById('cancelPayConfirm').addEventListener('click', closeModal);
          document.getElementById('confirmPayBtn').addEventListener('click', () => {
            const latestFin = getWorkerFinancials(wid);
            const latestWorker = getWorker(wid);
            if (amt <= 0 || amt > latestFin.totalOutstanding) {
              closeModal();
              showToast(t('err_overpay'));
              return;
            }
            if (latestWorker.status !== 'ACTIVE' || latestFin.netBalance < 0) {
              closeModal();
              showToast('Salary cannot be paid now.');
              return;
            }
            if (mode === 'UPI') {
              if (isDuplicateUpiReference(upiRef)) {
                closeModal();
                showToast(t('err_upi_dup'));
                return;
              }
            }

            let remainingToAllocate = amt;
            const allocations = [];
            const sortedPeriods = state.salaryPeriods
              .filter(p => p.workerId === wid)
              .sort((a, b) => a.month.localeCompare(b.month));

            sortedPeriods.forEach(p => {
              if (remainingToAllocate <= 0) return;
              const netDue = (p.earned + (p.bonus || 0)) - p.advances - (p.deductions || 0);
              const pending = Math.max(0, netDue - p.paid);
              if (pending > 0) {
                const alloc = Math.min(pending, remainingToAllocate);
                p.paid += alloc;
                remainingToAllocate -= alloc;
                allocations.push({ month: p.month, monthLabel: p.monthLabel, amount: alloc });
              }
            });

            const payment = {
              id: 'PAY_' + Date.now(),
              createdBy: getCurrentAdminActor(),
              workerId: wid,
              date,
              paidAt: new Date().toISOString(),
              amount: amt,
              mode,
              upiRef,
              notes,
              allocations
            };
            state.payments.unshift(payment);

            saveState();
            logActivity(`${getWorkerDisplayName(w)} (${wid}) — ${t('nav_payments')} ${formatINR(amt)}`);
            closeModal();
            renderActiveView();
            openPaymentReceipt(payment);
            showToast(`${t('btn_confirm_pay')} (${formatINR(amt)})`);
          });
        });
      }

      document.querySelectorAll('[data-receipt-id]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pay = state.payments.find(p => p.id === btn.getAttribute('data-receipt-id'));
          if (!pay) return;
          openPaymentReceipt(pay);
        });
      });

      // CSV Export
      const exportCsvBtn = document.getElementById('exportCsvBtn');
      if (exportCsvBtn) {
        exportCsvBtn.addEventListener('click', () => {
          const lines = ['Worker ID,Worker Name,Daily Wage,Total Earned,Advances,Salary Paid,Net Balance'];
          state.workers.filter(w => w.status === 'ACTIVE').forEach(w => {
            const fin = getWorkerFinancials(w.id);
            lines.push(`${w.id},"${getWorkerDisplayName(w)}",${w.dailyWage},${fin.totalEarned},${fin.totalAdvances},${fin.totalPaid},${fin.netBalance}`);
          });
          const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `Payroll_Report_${getLocalDateISO()}.csv`;
          a.click();
          URL.revokeObjectURL(url);
          showToast(t('btn_export_csv'));
        });
      }

      // Settings Form
      const settingsForm = document.getElementById('settingsForm');
      if (settingsForm) {
        settingsForm.addEventListener('submit', async e => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const submitButton = settingsForm.querySelector('button[type="submit"]');
          submitButton.disabled = true;
          try {
            await window.SeleryAuth.updateAdmin('admin1', {
              name: fd.get('admin1Name'),
              username: fd.get('admin1Username'),
              password: fd.get('admin1Password')
            });
            await window.SeleryAuth.updateAdmin('admin2', {
              name: fd.get('admin2Name'),
              username: fd.get('admin2Username'),
              password: fd.get('admin2Password')
            });
            state.settings.companyName = fd.get('companyName').trim();
            state.settings.defaultDailyWage = parseAmount(fd.get('defaultDailyWage'));
            state.settings.halfDayRatio = Number(fd.get('halfDayRatio'));
            state.settings.maxOverAdvanceDays = Number(fd.get('maxOverAdvanceDays')) || 10;
            state.settings.holidayPaid = fd.get('holidayPaid') === 'true';
          saveState();
          renderBrandHeaders();
          showToast(t('btn_save_set'));
          } catch (error) {
            console.error('Settings could not be saved.', error);
            showToast('Could not save your changes. Please try again or contact your administrator.');
          } finally {
            submitButton.disabled = false;
          }
        });
      }

    }

    /* ==========================================================================
       8. INITIALIZATION
       ========================================================================== */
    function initApp() {

      const hasLegacyReceiptState = state.payments.some(payment =>
        payment.receiptSavePending !== undefined || payment.receiptReturnRoute !== undefined
      );
      if (hasLegacyReceiptState) {
        state.payments.forEach(payment => {
          delete payment.receiptSavePending;
          delete payment.receiptReturnRoute;
        });
      }

      const todayISO = getLocalDateISO();
      const currentMonth = todayISO.slice(0, 7);
      state.selectedAttendanceDate = todayISO;
      lastKnownLocalDate = todayISO;
      attendanceDateWasManuallyChanged = false;
      state.selectedSalaryMonth = currentMonth;
      state.selectedProfileMonth = currentMonth;
      state.selectedProfileDate = todayISO;
      state.selectedAdvanceHistoryMonth = currentMonth;
      state.selectedSalaryHistoryMonth = currentMonth;
      monthPaymentSelection = { workerId: null, month: null };

      if (hasLegacyReceiptState ||
          attendanceDraftMigrationPending || companyNameMigrationPending) {
        saveState();
        attendanceDraftMigrationPending = false;
        companyNameMigrationPending = false;
      }

      initializeRouteHistory();
      window.addEventListener('popstate', handleAppHistoryPopState);

      document.documentElement.lang = 'en';
      document.addEventListener('submit', handleInlineFormSubmit, true);
      document.addEventListener('input', handleInlineFieldInput);
      document.addEventListener('change', handleInlineFieldInput);
      document.addEventListener('focusout', handleInlineFieldBlur);
      document.addEventListener('visibilitychange', handleAttendanceAppResume);
      window.addEventListener('focus', handleAttendanceAppResume);
      bindConfirmationActionProtection();
      renderStaticChromeIcons();
      renderBrandHeaders();
      renderNavigation();
      updateSyncUI();
      renderActiveView();
      bindMobileTabSwipe();
      bindMobileKeyboardLayout();

      document.getElementById('mobileMenuBtn').addEventListener('click', openMobileDrawer);
      document.getElementById('drawerBackdrop').addEventListener('click', closeMobileDrawer);
      document.getElementById('drawerOfflineBtn').addEventListener('click', async () => {
        if (document.getElementById('drawerOfflineBtn').disabled) return;
        const saved = await saveState();
        if (saved) showToast('Sync completed.');
      });

      document.getElementById('sidebarCollapseBtn').addEventListener('click', () => {
        document.getElementById('appSidebar').classList.toggle('is-collapsed');
      });

      document.getElementById('appLogoutBtn').addEventListener('click', () => {
        window.SeleryAuth.logout();
      });

      document.getElementById('globalSearchInput').addEventListener('input', e => {
        state.searchQuery = e.target.value;
        if (state.activeRoute !== 'workers') {
          navigateTo('workers');
        } else {
          renderActiveView();
        }
      });

      scheduleAttendanceAutoSave();
    }

    function showLocalGate(message, canRetry) {
      const gate = document.getElementById('localGate');
      const retry = document.getElementById('localGateRetry');
      gate.hidden = false;
      gate.classList.toggle('has-error', canRetry);
      document.getElementById('localGateSpinner').hidden = canRetry;
      document.getElementById('localGateMessage').textContent = message;
      retry.style.display = canRetry ? 'block' : 'none';
    }

    function startLocalApp() {
      if (!window.SeleryAuth.requireSession()) return;
      document.getElementById('localGateRetry').addEventListener('click', () => window.location.reload());
      document.body.classList.add('is-loading');
      loadOnlineState().then(restored => {
        document.body.classList.remove('is-loading');
        state = Object.assign(buildDefaultState(), restored, {
          settings: Object.assign(buildDefaultState().settings, restored.settings || {})
        });
        const requestedRoute = new URLSearchParams(window.location.search).get('route');
        if (canAccessFullPayroll() && (requestedRoute === 'workers' || requestedRoute === 'attendance')) {
          state.activeRoute = requestedRoute;
        } else if (!canAccessFullPayroll()) {
          state.activeRoute = 'attendance';
          window.history.replaceState({}, '', 'app.html?route=attendance');
        }
        document.querySelector('.app-shell').style.display = '';
        document.getElementById('localGate').hidden = true;
        initApp();
      }).catch(error => {
        document.body.classList.remove('is-loading');
        console.error('Payroll data could not be loaded.', error);
        showLocalGate('Payroll data could not be loaded. Check your connection and try again.', true);
      });
    }

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startLocalApp);
    } else {
      startLocalApp();
    }

