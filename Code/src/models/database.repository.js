
export const findOne = async ({
    model,
    filter = {},
    select = '',
    options = {},
}) => {
    const doc = await model.findOne(filter).select(select)
    if(options.lean) {
        doc.leant();
    }
    return doc;
}

export const create = async ({
    model,
    data = [{}],
    options = {validateBeforeSave: true},
}) => {
    return await model.create(data, options);
}

export const createOne = async ({
  model,
  data = {},
  options = {},
}) => {
  return await model.create(data);
};