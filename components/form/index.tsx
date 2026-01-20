'use client';

import { useForm } from 'react-hook-form';

type FormValues = {
  userName: string;
  age: number | null;
  projectName: string;
  tasksName: string;
};

export default function CamundaForm() {
const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      userName: '',
      age: null,
      projectName: '',
      tasksName: '',
    }
  });
    
 const onApprove = (data: FormValues) => {
    console.log('Approved:', data);
  };

  const onReject = (data: FormValues) => {
    console.log('Rejected:', data);
  };

  const onCancel = () => {
    reset();
  };

  return (
    <div className="mx-auto max-w-md">
      <h2 className="my-6 text-center text-xl font-semibold text-gray">
        Form
      </h2>

      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            User Name
          </label>
          <input
            {...register('userName', {
              required: 'User name is required',
              minLength: {
                value: 3,
                message: 'Minimum 3 characters',
              },
            })}
            className="mt-1 w-full rounded-lg border border-gray-400 px-3 py-2"
            placeholder="User name"
          />
          {errors.userName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.userName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Age
          </label>
          <input
            type="number"
            {...register('age', {
              required: 'Age is required',
                validate: (value: number | null) => {
                  if (value === null || Number.isNaN(value)) {
                    return 'Age is required';
                  }

                  if (value <= 0) {
                    return 'Age must be a positive number';
                  }

                  return true;
                },
            })}
            className="mt-1 w-full rounded-lg border border-gray-400 px-3 py-2"
            placeholder="Age"
          />
          {errors.age && (
            <p className="mt-1 text-sm text-red-500">
              {errors.age.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Project Name
          </label>
          <input
            {...register('projectName', {
              required: 'Project name is required',
            })}
            className="mt-1 w-full rounded-lg border border-gray-400 px-3 py-2"
            placeholder="Project Name"
          />
          {errors.projectName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.projectName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tasks Name
          </label>
          <textarea
            {...register('tasksName', {
              required: 'Tasks are required',
              minLength: {
                value: 5,
                message: 'Minimum 5 characters',
              },
            })}
            className="mt-1 w-full rounded-lg border border-gray-400 px-3 py-2"
            placeholder="Tasks Name"
            rows={3}
          />
          {errors.tasksName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.tasksName.message}
            </p>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={handleSubmit(onReject)}
            className="rounded-lg border border-red-500 px-4 py-2 text-red-500 cursor-pointer"
          >
            Reject
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border px-4 py-2 text-gray-600 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit(onApprove)}
            disabled={isSubmitting}
            className="rounded-lg bg-[#747ec4] px-4 py-2 text-white cursor-pointer"
          >
            Approve
          </button>
        </div>
      </form>
    </div>
  );
}
