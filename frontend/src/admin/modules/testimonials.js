export default {
  singular: 'Testimonial',
  titleField: 'name',
  subtitleField: 'organisation',
  defaults: {
    name: '',
    organisation: '',
    designation: '',
    review: '',
    rating: 5,
    active: true,
    sort_order: 0,
  },
  fields: [
    ['photo', 'Profile photo', 'image'],
    ['name', 'Customer name', 'text', true],
    ['organisation', 'Organisation', 'text'],
    ['designation', 'Designation', 'text'],
    ['review', 'Review', 'textarea', true],
    ['rating', 'Rating (1-5)', 'number'],
    ['sort_order', 'Display order', 'number'],
    ['active', 'Approved and visible', 'checkbox'],
  ],
};
